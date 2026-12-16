import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceAfterClash,
  commitPlayerMove,
  completeAriseExtraction,
  createInitialColiseumState,
  resolveClashTurn,
  triggerAriseShatter,
} from './arenaEngine';
import { INITIAL_DECK } from './gameState';

test('createInitialColiseumState initializes 5-card hand, 10/10 HP, and turn 1', () => {
  const duel = createInitialColiseumState('Aggressive', INITIAL_DECK);
  assert.equal(duel.turn, 1);
  assert.equal(duel.maxTurns, 5);
  assert.equal(duel.phase, 'PLAYER_TURN');
  assert.equal(duel.playerHp, 10);
  assert.equal(duel.opponentHp, 10);
  assert.equal(duel.playerHand.length, 5);
});

test('commitPlayerMove -> resolveClashTurn calculates damage, Chain x2, and Turn 3 escalation', () => {
  let duel = createInitialColiseumState('Aggressive', INITIAL_DECK);
  const firstCardId = duel.playerHand[0]!.id;

  duel = commitPlayerMove(duel, firstCardId, 'STRIKE');
  assert.equal(duel.phase, 'OPPONENT_TELEGRAPH');

  duel = resolveClashTurn(duel);
  assert.equal(duel.phase, 'CLASH_RESOLVE');
  assert.ok(duel.lastClash !== null);
  assert.ok(duel.lastClash!.damageToOpponent >= 1);
  assert.equal(duel.lastClash!.chainX2Triggered, false);

  duel = advanceAfterClash(duel);
  assert.equal(duel.turn, 2);
  assert.equal(duel.phase, 'PLAYER_TURN');

  // Play same special twice in a row -> CHAIN x2!
  duel = commitPlayerMove(duel, firstCardId, 'STRIKE');
  duel = resolveClashTurn(duel);
  assert.equal(duel.lastClash!.chainX2Triggered, true);
  assert.match(duel.lastClash!.chainBonusLabel ?? '', /CHAIN x2/);

  // Advance to Turn 3 -> Escalation triggers
  duel = advanceAfterClash(duel);
  assert.equal(duel.turn, 3);
  assert.match(duel.combatLog[0], /TURN 3 ESCALATION/);
});

test('Victory leads to DUEL_END -> ARISE_SHATTER -> ARISE_EXTRACTED with FROZEN -20% shadow', () => {
  let duel = createInitialColiseumState('Balanced', INITIAL_DECK);
  duel = {
    ...duel,
    turn: 5,
    opponentHp: 1,
    playerHp: 8,
  };
  duel = commitPlayerMove(duel, duel.playerHand[0]!.id, 'STRIKE');
  duel = resolveClashTurn(duel);
  duel = advanceAfterClash(duel);

  assert.equal(duel.phase, 'DUEL_END');
  assert.equal(duel.winner, 'PLAYER');
  assert.equal(duel.extractedShadow?.rarity, 'SHADOW');
  assert.equal(duel.extractedShadow?.penaltyTag, 'FROZEN -20%');

  duel = triggerAriseShatter(duel);
  assert.equal(duel.phase, 'ARISE_SHATTER');

  duel = completeAriseExtraction(duel);
  assert.equal(duel.phase, 'ARISE_EXTRACTED');
});
