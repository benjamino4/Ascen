import type { ArenaStance, CardRarity, CardSpecial, ShadowCard } from './gameState';

export type BattleAction = 'STRIKE' | 'GUARD' | 'CHANNEL';

export type DuelPhase =
  | 'PLAYER_TURN'
  | 'OPPONENT_TELEGRAPH'
  | 'CLASH_RESOLVE'
  | 'DUEL_END'
  | 'ARISE_SHATTER'
  | 'ARISE_EXTRACTED';

export interface ArenaCard {
  id: string;
  name: string;
  rarity: CardRarity;
  atk: number;
  def: number;
  special: CardSpecial;
  penaltyTag?: string;
}

export interface ClashSummary {
  turn: number;
  playerCard: ArenaCard;
  opponentCard: ArenaCard;
  playerAction: BattleAction;
  opponentAction: BattleAction;
  playerFinalAtk: number;
  playerFinalDef: number;
  opponentFinalAtk: number;
  opponentFinalDef: number;
  damageToOpponent: number;
  damageToPlayer: number;
  playerHeal: number;
  opponentHeal: number;
  playerShieldGranted: number;
  opponentShieldGranted: number;
  chainX2Triggered: boolean;
  chainBonusLabel: string | null;
  escalationActive: boolean;
  playerAwakened: boolean;
  opponentAwakened: boolean;
  activeSpecials: CardSpecial[];
  logLines: [string, string];
}

export interface ColiseumDuelState {
  turn: number;
  maxTurns: number;
  phase: DuelPhase;
  playerHp: number;
  playerMaxHp: number;
  opponentHp: number;
  opponentMaxHp: number;
  playerShield: number;
  opponentShield: number;
  playerStance: ArenaStance;
  playerHand: ArenaCard[];
  opponentDeck: ArenaCard[];
  selectedCardId: string;
  selectedAction: BattleAction | null;
  lastPlayerSpecial: CardSpecial | null;
  pendingPlayerCard: ArenaCard | null;
  pendingPlayerAction: BattleAction | null;
  pendingOpponentCard: ArenaCard | null;
  pendingOpponentAction: BattleAction | null;
  lastClash: ClashSummary | null;
  combatLog: [string, string];
  winner: 'PLAYER' | 'OPPONENT' | null;
  coresReward: number;
  xpReward: number;
  upsetBonus: boolean;
  extractedShadow: ShadowCard | null;
}

export const FALLBACK_HAND_CARDS: ArenaCard[] = [
  {
    id: 'h-igris',
    name: 'Igris, Blood-Red',
    rarity: 'SHADOW',
    atk: 6,
    def: 3,
    special: 'Double Attack',
    penaltyTag: 'FROZEN -20%',
  },
  {
    id: 'h-fang',
    name: 'Crimson Fang',
    rarity: 'EPIC',
    atk: 5,
    def: 2,
    special: 'Pierce',
  },
  {
    id: 'h-aegis',
    name: 'Abyssal Aegis',
    rarity: 'RARE',
    atk: 2,
    def: 5,
    special: 'Shield',
  },
  {
    id: 'h-siphon',
    name: 'Soul Siphon',
    rarity: 'EPIC',
    atk: 4,
    def: 3,
    special: 'Drain',
  },
  {
    id: 'h-remedy',
    name: 'Astral Pulse',
    rarity: 'LEGENDARY',
    atk: 3,
    def: 4,
    special: 'Heal',
  },
];

export const VEX_OPPONENT_DECK: ArenaCard[] = [
  {
    id: 'vex-1',
    name: 'Blood-Fang Cerberus',
    rarity: 'EPIC',
    atk: 5,
    def: 2,
    special: 'Pierce',
  },
  {
    id: 'vex-2',
    name: 'Scarlet Reaver',
    rarity: 'RARE',
    atk: 4,
    def: 3,
    special: 'Double Attack',
  },
  {
    id: 'vex-3',
    name: 'Obsidian Ward',
    rarity: 'RARE',
    atk: 2,
    def: 4,
    special: 'Shield',
  },
  {
    id: 'vex-4',
    name: 'Crimson Leech',
    rarity: 'EPIC',
    atk: 4,
    def: 2,
    special: 'Steal',
  },
  {
    id: 'vex-5',
    name: 'Vex Sovereign Edge',
    rarity: 'LEGENDARY',
    atk: 6,
    def: 3,
    special: 'Drain',
  },
];

export function buildPlayerArenaHand(deck: ShadowCard[]): ArenaCard[] {
  const fromDeck: ArenaCard[] = deck.slice(0, 5).map((card) => ({
    id: card.id,
    name: card.name,
    rarity: card.rarity,
    atk: card.atk,
    def: card.def,
    special: card.special,
    penaltyTag: card.penaltyTag,
  }));

  const hand = [...fromDeck];
  for (const fallback of FALLBACK_HAND_CARDS) {
    if (hand.length >= 5) break;
    if (!hand.some((c) => c.name === fallback.name)) {
      hand.push(fallback);
    }
  }
  return hand.slice(0, 5);
}

export function createInitialColiseumState(
  stance: ArenaStance,
  deck: ShadowCard[],
): ColiseumDuelState {
  const playerHand = buildPlayerArenaHand(deck);
  return {
    turn: 1,
    maxTurns: 5,
    phase: 'PLAYER_TURN',
    playerHp: 10,
    playerMaxHp: 10,
    opponentHp: 10,
    opponentMaxHp: 10,
    playerShield: 0,
    opponentShield: 0,
    playerStance: stance,
    playerHand,
    opponentDeck: VEX_OPPONENT_DECK,
    selectedCardId: playerHand[0]!.id,
    selectedAction: null,
    lastPlayerSpecial: null,
    pendingPlayerCard: null,
    pendingPlayerAction: null,
    pendingOpponentCard: null,
    pendingOpponentAction: null,
    lastClash: null,
    combatLog: [
      `[${stance.toUpperCase()} STANCE] @SungJin enters the Astral Coliseum.`,
      `Turn 1/5 — Select a card + STRIKE / GUARD / CHANNEL.`,
    ],
    winner: null,
    coresReward: 0,
    xpReward: 0,
    upsetBonus: true,
    extractedShadow: null,
  };
}

export function chooseOpponentMove(
  state: ColiseumDuelState,
): { card: ArenaCard; action: BattleAction } {
  const idx = (state.turn - 1) % state.opponentDeck.length;
  const card = state.opponentDeck[idx]!;
  // @Vex is Aggro B-Rank, favors STRIKE, switches to CHANNEL on turn 3 or GUARD when low HP
  let action: BattleAction = 'STRIKE';
  if (state.opponentHp <= 3 && card.def >= 3) {
    action = 'GUARD';
  } else if (state.turn === 3) {
    action = 'CHANNEL';
  } else if (card.special === 'Shield') {
    action = 'GUARD';
  }
  return { card, action };
}

export function commitPlayerMove(
  state: ColiseumDuelState,
  cardId: string,
  action: BattleAction,
): ColiseumDuelState {
  if (state.phase !== 'PLAYER_TURN') return state;
  const chosenCard =
    state.playerHand.find((c) => c.id === cardId) ?? state.playerHand[0]!;
  const oppMove = chooseOpponentMove(state);

  return {
    ...state,
    phase: 'OPPONENT_TELEGRAPH',
    selectedCardId: chosenCard.id,
    selectedAction: action,
    pendingPlayerCard: chosenCard,
    pendingPlayerAction: action,
    pendingOpponentCard: oppMove.card,
    pendingOpponentAction: oppMove.action,
    combatLog: [
      `@SungJin commits ${chosenCard.name} (${action})!`,
      `OPPONENT ACTING... @Vex channels crimson mana.`,
    ],
  };
}

function stanceAtkMod(stance: ArenaStance, action: BattleAction): number {
  if (stance === 'Aggressive' && action === 'STRIKE') return 2;
  if (stance === 'Balanced' && action === 'CHANNEL') return 1;
  return 0;
}

function stanceDefMod(stance: ArenaStance, action: BattleAction): number {
  if (stance === 'Defensive' && action === 'GUARD') return 2;
  if (stance === 'Balanced' && action === 'GUARD') return 1;
  return 0;
}

export function resolveClashTurn(state: ColiseumDuelState): ColiseumDuelState {
  if (
    state.phase !== 'OPPONENT_TELEGRAPH' ||
    !state.pendingPlayerCard ||
    !state.pendingPlayerAction ||
    !state.pendingOpponentCard ||
    !state.pendingOpponentAction
  ) {
    return state;
  }

  const pCard = state.pendingPlayerCard;
  const pAct = state.pendingPlayerAction;
  const oCard = state.pendingOpponentCard;
  const oAct = state.pendingOpponentAction;

  const escalationActive = state.turn >= 3;
  const playerAwakened = state.playerHp <= 3;
  const opponentAwakened = state.opponentHp <= 3;

  // Chain x2 if player plays the same Special twice in a row
  const chainX2Triggered =
    state.lastPlayerSpecial !== null && state.lastPlayerSpecial === pCard.special;
  const isDefensiveSpecial = pCard.special === 'Heal' || pCard.special === 'Shield';
  const chainAtkBonus = chainX2Triggered && !isDefensiveSpecial ? 2 : 0;
  const chainHpBonus = chainX2Triggered && isDefensiveSpecial ? 2 : 0;

  // Frozen -20% penalty reduces base card power slightly if Shadow
  const pBaseAtk = pCard.penaltyTag ? Math.max(1, Math.floor(pCard.atk * 0.8)) : pCard.atk;
  const pBaseDef = pCard.penaltyTag ? Math.max(1, Math.floor(pCard.def * 0.8)) : pCard.def;

  let pAtk =
    pBaseAtk +
    (pAct === 'STRIKE' ? 2 : pAct === 'CHANNEL' ? 1 : 0) +
    stanceAtkMod(state.playerStance, pAct) +
    (escalationActive && (pCard.rarity === 'SHADOW' || pAct === 'STRIKE') ? 2 : 0) +
    (playerAwakened ? 2 : 0) +
    chainAtkBonus;

  let pDef =
    pBaseDef +
    (pAct === 'GUARD' ? 3 : pAct === 'CHANNEL' ? 1 : 0) +
    stanceDefMod(state.playerStance, pAct) +
    state.playerShield;

  let oAtk =
    oCard.atk +
    (oAct === 'STRIKE' ? 2 : oAct === 'CHANNEL' ? 1 : 0) +
    (escalationActive ? 1 : 0) +
    (opponentAwakened ? 2 : 0);

  let oDef =
    oCard.def +
    (oAct === 'GUARD' ? 3 : oAct === 'CHANNEL' ? 1 : 0) +
    state.opponentShield;

  // Apply Specials
  let pHeal = chainHpBonus;
  let oHeal = 0;
  let pShieldGrant = pAct === 'GUARD' ? 2 : 0;
  let oShieldGrant = oAct === 'GUARD' ? 2 : 0;
  let playerPierces = false;
  let opponentPierces = false;

  if (pCard.special === 'Heal') pHeal += 2;
  if (pCard.special === 'Shield') pShieldGrant += 3;
  if (pCard.special === 'Double Attack') pAtk += 2;
  if (pCard.special === 'Steal') {
    pAtk += 1;
    oAtk = Math.max(1, oAtk - 1);
  }
  if (pCard.special === 'Pierce') playerPierces = true;
  if (pCard.special === 'Drain') {
    pAtk += 1;
    pHeal += 1;
  }

  if (oCard.special === 'Heal') oHeal += 2;
  if (oCard.special === 'Shield') oShieldGrant += 2;
  if (oCard.special === 'Double Attack') oAtk += 2;
  if (oCard.special === 'Steal') {
    oAtk += 1;
    pAtk = Math.max(1, pAtk - 1);
  }
  if (oCard.special === 'Pierce') opponentPierces = true;
  if (oCard.special === 'Drain') {
    oAtk += 1;
    oHeal += 1;
  }

  // Clash damage math (balanced for 10 HP 3-5 turn tactical pacing)
  const effectiveODef = playerPierces ? Math.floor(oDef * 0.4) : oDef;
  const effectivePDef = opponentPierces ? Math.floor(pDef * 0.4) : pDef;

  let dmgToOpp =
    pAct === 'GUARD'
      ? Math.max(0, Math.floor((pAtk - effectiveODef) * 0.35))
      : Math.max(1, Math.round((pAtk - effectiveODef * 0.65) * 0.45));

  let dmgToPlayer =
    oAct === 'GUARD'
      ? Math.max(0, Math.floor((oAtk - effectivePDef) * 0.35))
      : Math.max(1, Math.round((oAtk - effectivePDef * 0.65) * 0.45));

  // Clean guard blocks incoming attack completely when DEF >= ATK
  if (pAct === 'GUARD' && effectivePDef >= oAtk) {
    dmgToPlayer = 0;
  }
  if (oAct === 'GUARD' && effectiveODef >= pAtk) {
    dmgToOpp = 0;
  }

  const nextPlayerHp = Math.min(
    state.playerMaxHp,
    Math.max(0, state.playerHp - dmgToPlayer + pHeal),
  );
  const nextOpponentHp = Math.min(
    state.opponentMaxHp,
    Math.max(0, state.opponentHp - dmgToOpp + oHeal),
  );

  const activeSpecials: CardSpecial[] = Array.from(
    new Set([pCard.special, oCard.special]),
  );

  const line1 = `${pCard.name} (${pAtk} ATK) vs ${oCard.name} (${oDef} DEF) -> -${dmgToOpp} HP${
    chainX2Triggered ? ' [CHAIN x2!]' : ''
  }`;
  const line2 = `@Vex strikes (${oAtk} ATK vs ${pDef} DEF) -> -${dmgToPlayer} HP${
    pHeal > 0 ? ` · +${pHeal} HEAL` : ''
  }`;

  const summary: ClashSummary = {
    turn: state.turn,
    playerCard: pCard,
    opponentCard: oCard,
    playerAction: pAct,
    opponentAction: oAct,
    playerFinalAtk: pAtk,
    playerFinalDef: pDef,
    opponentFinalAtk: oAtk,
    opponentFinalDef: oDef,
    damageToOpponent: dmgToOpp,
    damageToPlayer: dmgToPlayer,
    playerHeal: pHeal,
    opponentHeal: oHeal,
    playerShieldGranted: pShieldGrant,
    opponentShieldGranted: oShieldGrant,
    chainX2Triggered,
    chainBonusLabel: chainX2Triggered
      ? isDefensiveSpecial
        ? 'CHAIN x2 (+2 HP)'
        : 'CHAIN x2 (+2 ATK)'
      : null,
    escalationActive,
    playerAwakened,
    opponentAwakened,
    activeSpecials,
    logLines: [line1, line2],
  };

  return {
    ...state,
    phase: 'CLASH_RESOLVE',
    playerHp: nextPlayerHp,
    opponentHp: nextOpponentHp,
    playerShield: pShieldGrant,
    opponentShield: oShieldGrant,
    lastPlayerSpecial: pCard.special,
    lastClash: summary,
    combatLog: [line1, line2],
  };
}

export function advanceAfterClash(state: ColiseumDuelState): ColiseumDuelState {
  if (state.phase !== 'CLASH_RESOLVE') return state;

  const koReached = state.playerHp <= 0 || state.opponentHp <= 0;
  const maxTurnsReached = state.turn >= state.maxTurns;

  if (koReached || maxTurnsReached) {
    const playerWon =
      state.opponentHp <= 0 ||
      (state.playerHp > 0 && state.playerHp >= state.opponentHp);

    const coresReward = playerWon ? 60 : 10;
    const xpReward = playerWon ? 45 : 15;
    const defeatedCard = state.lastClash?.opponentCard ?? state.opponentDeck[0]!;

    const extractedShadow: ShadowCard | null = playerWon
      ? {
          id: `shadow-${defeatedCard.id}-${state.turn}`,
          name: `Shadow ${defeatedCard.name}`,
          rarity: 'SHADOW',
          cost: 3,
          power: `ATK ${defeatedCard.atk + 10}`,
          atk: defeatedCard.atk + 2,
          def: defeatedCard.def + 1,
          special: defeatedCard.special,
          penaltyTag: 'FROZEN -20%',
          equipped: false,
        }
      : null;

    return {
      ...state,
      phase: 'DUEL_END',
      winner: playerWon ? 'PLAYER' : 'OPPONENT',
      coresReward,
      xpReward,
      extractedShadow,
      combatLog: [
        playerWon
          ? `[VICTORY] @SungJin upset B-Rank @Vex! +${coresReward} Cores · +${xpReward} XP`
          : `[DEFEAT] @Vex overwhelmed E-Rank @SungJin. +${xpReward} XP`,
        playerWon
          ? `Shadow Extraction ready: ${defeatedCard.name}`
          : 'Retreat & reinforce your Shadow Arsenal.',
      ],
    };
  }

  const nextTurn = state.turn + 1;
  return {
    ...state,
    turn: nextTurn,
    phase: 'PLAYER_TURN',
    selectedAction: null,
    pendingPlayerCard: null,
    pendingPlayerAction: null,
    pendingOpponentCard: null,
    pendingOpponentAction: null,
    combatLog: [
      nextTurn === 3
        ? `TURN 3 ESCALATION! Coliseum fissures ignite!`
        : `Turn ${nextTurn}/${state.maxTurns} — Choose your card + action.`,
      state.playerHp <= 3
        ? `AWAKENING ACTIVE! +2 ATK surge on @SungJin.`
        : state.lastClash?.logLines[0] ?? 'Awaiting command.',
    ],
  };
}

export function triggerAriseShatter(state: ColiseumDuelState): ColiseumDuelState {
  if (state.phase !== 'DUEL_END' || state.winner !== 'PLAYER') return state;
  return {
    ...state,
    phase: 'ARISE_SHATTER',
    combatLog: [
      `[ ARISE ] The Astral Coliseum fractures into void shards...`,
      `Draining defeated essence into a Shadow Vessel...`,
    ],
  };
}

export function completeAriseExtraction(state: ColiseumDuelState): ColiseumDuelState {
  if (state.phase !== 'ARISE_SHATTER') return state;
  return {
    ...state,
    phase: 'ARISE_EXTRACTED',
    combatLog: [
      `[ SHADOW EXTRACTED ] ${state.extractedShadow?.name ?? 'Shadow Vassal'} bound!`,
      `System Penalty Applied: FROZEN -20%`,
    ],
  };
}
