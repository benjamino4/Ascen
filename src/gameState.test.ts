import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BLACK_HOLE_VORTEX_STREAMS,
  CARD_FOIL_CATALOG,
  INITIAL_PLAYER_STATE,
  SYSTEM_PARTICLES,
  advanceScenarioDay,
  applyColiseumOutcome,
  extractAndEquipShadow,
  getActiveDockTab,
  getCappedDevicePixelRatio,
  initTelegramMiniApp,
  lockArenaStance,
  openQuickPack,
  revealHiddenRule,
  sacrificeDeckCard,
  toggleDeckCard,
  unlockOrEquipFoil,
  type TelegramWebApp,
} from './gameState';

test('INITIAL_PLAYER_STATE starts as E-Rank mortal with frozen shadow penalty card', () => {
  assert.equal(INITIAL_PLAYER_STATE.rank, 'E');
  assert.equal(INITIAL_PLAYER_STATE.level, 1);
  assert.equal(INITIAL_PLAYER_STATE.atk, 14);
  assert.equal(INITIAL_PLAYER_STATE.def, 11);
  assert.equal(INITIAL_PLAYER_STATE.deck[0]?.penaltyTag, 'FROZEN -20%');
  assert.equal(SYSTEM_PARTICLES.length, 6);
  assert.equal(BLACK_HOLE_VORTEX_STREAMS.length, 14);
  assert.match(BLACK_HOLE_VORTEX_STREAMS[0]!.d, /^M [\d.]+ [\d.]+ C .*, 200 220$/);
  assert.equal(getCappedDevicePixelRatio(3, 2), 1);
  assert.equal(getCappedDevicePixelRatio(2), 1);
});

test('initTelegramMiniApp invokes Telegram WebApp lock methods', () => {
  const calls: string[] = [];
  const mockTg: TelegramWebApp = {
    ready: () => calls.push('ready'),
    expand: () => calls.push('expand'),
    disableVerticalSwipes: () => calls.push('disableVerticalSwipes'),
    setHeaderColor: (c) => calls.push(`header:${c}`),
    setBackgroundColor: (c) => calls.push(`bg:${c}`),
    initDataUnsafe: { user: { username: 'Dokja' } },
  };
  const name = initTelegramMiniApp(mockTg);
  assert.equal(name, '@Dokja');
  assert.deepEqual(calls, [
    'ready',
    'expand',
    'disableVerticalSwipes',
    'header:#05060C',
    'bg:#05060C',
  ]);
});

test('revealHiddenRule spends 1 insight once and reveals rule', () => {
  const revealed = revealHiddenRule(INITIAL_PLAYER_STATE);
  assert.equal(revealed.insight, 1);
  assert.equal(revealed.hiddenRuleRevealed, true);
  assert.equal(revealHiddenRule(revealed).insight, 1);
});

test('advanceScenarioDay & lockArenaStance update cores, streak, and XP', () => {
  const day4 = advanceScenarioDay(INITIAL_PLAYER_STATE);
  assert.equal(day4.scenarioDay, 4);
  assert.equal(day4.cores, 135);
  assert.equal(day4.streak, 4);

  const afterStance = lockArenaStance({ ...INITIAL_PLAYER_STATE, xp: 90 }, 'Defensive');
  assert.equal(afterStance.selectedStance, 'Defensive');
  assert.equal(afterStance.cores, 155);
  assert.equal(afterStance.level, 2);
  assert.equal(afterStance.xp, 10);
  assert.match(afterStance.lastDuelResult ?? '', /Defensive Stance/);
});

test('applyColiseumOutcome & extractAndEquipShadow update deck and progression', () => {
  const won = applyColiseumOutcome(INITIAL_PLAYER_STATE, {
    won: true,
    coresDelta: 60,
    xpDelta: 45,
    fromScenario: true,
  });
  assert.equal(won.cores, 180);
  assert.equal(won.scenarioDay, 4);
  assert.equal(won.streak, 4);

  const extracted = extractAndEquipShadow(won, {
    id: 'shadow-vex-1',
    name: 'Shadow Blood-Fang Cerberus',
    rarity: 'SHADOW',
    cost: 3,
    power: 'ATK 15',
    atk: 7,
    def: 3,
    special: 'Pierce',
    penaltyTag: 'FROZEN -20%',
    equipped: false,
  });
  assert.equal(extracted.deck[0]?.id, 'shadow-vex-1');
  assert.equal(extracted.deck[0]?.equipped, true);
  assert.equal(extracted.deck.filter((c) => c.equipped).length, 3);
});

test('openQuickPack & toggleDeckCard enforce limits cleanly', () => {
  const afterPack = openQuickPack(INITIAL_PLAYER_STATE, 40);
  assert.equal(afterPack.cores, 80);
  assert.equal(afterPack.insight, 3);

  const blocked = toggleDeckCard(INITIAL_PLAYER_STATE, 'c4');
  assert.equal(blocked.deck.find((c) => c.id === 'c4')?.equipped, false);
});

test('getActiveDockTab maps floating windows to bottom dock tabs', () => {
  assert.equal(getActiveDockTab(null), 'base');
  assert.equal(getActiveDockTab({ type: 'arena' }), 'arena');
  assert.equal(getActiveDockTab({ type: 'coliseum' }), 'arena');
  assert.equal(getActiveDockTab({ type: 'deck' }), 'deck');
  assert.equal(getActiveDockTab({ type: 'status' }), 'profile');
  assert.equal(getActiveDockTab({ type: 'scenario' }), 'base');
});

test('sacrificeDeckCard consumes card into Cores and preserves at least 1 card', () => {
  const { nextState, sacrificed, coresGained } = sacrificeDeckCard(
    INITIAL_PLAYER_STATE,
    INITIAL_PLAYER_STATE.deck[0]!.id,
  );
  assert.equal(sacrificed?.rarity, 'SHADOW');
  assert.equal(coresGained, 35);
  assert.equal(nextState.cores, INITIAL_PLAYER_STATE.cores + 35);
  assert.equal(nextState.deck.length, INITIAL_PLAYER_STATE.deck.length - 1);
  assert.ok(nextState.deck.some((c) => c.equipped));
});

test('premium holo foils start locked and unlockOrEquipFoil enforces Core cost', () => {
  assert.deepEqual(INITIAL_PLAYER_STATE.unlockedFoils, ['none']);
  assert.equal(INITIAL_PLAYER_STATE.equippedFoil, 'none');
  assert.equal(CARD_FOIL_CATALOG.filter((f) => f.premium).length, 4);

  const blocked = unlockOrEquipFoil(INITIAL_PLAYER_STATE, 'oilslick');
  assert.equal(blocked.unlockedNow, false);
  assert.equal(blocked.nextState.equippedFoil, 'none');

  const unlocked = unlockOrEquipFoil(INITIAL_PLAYER_STATE, 'gold');
  assert.equal(unlocked.unlockedNow, true);
  assert.equal(unlocked.nextState.cores, INITIAL_PLAYER_STATE.cores - 60);
  assert.equal(unlocked.nextState.equippedFoil, 'gold');
  assert.ok(unlocked.nextState.unlockedFoils.includes('gold'));
});
