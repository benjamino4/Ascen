export type NavTab = 'base' | 'arena' | 'deck' | 'profile';
export type WindowTheme = 'system' | 'scenario' | 'ascended' | 'danger';
export type ArenaStance = 'Aggressive' | 'Defensive' | 'Balanced';
export type CardRarity = 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY' | 'SHADOW';
export type CardSpecial =
  | 'Heal'
  | 'Shield'
  | 'Double Attack'
  | 'Steal'
  | 'Pierce'
  | 'Drain';
export type CardFoilId = 'none' | 'gold' | 'prism' | 'crystal' | 'oilslick';

export interface CardFoilOption {
  id: CardFoilId;
  label: string;
  cost: number;
  premium: boolean;
}

export const CARD_FOIL_CATALOG: CardFoilOption[] = [
  { id: 'none', label: 'Standard Glare', cost: 0, premium: false },
  { id: 'gold', label: 'Gold Holo', cost: 60, premium: true },
  { id: 'prism', label: 'Prism Holo', cost: 90, premium: true },
  { id: 'crystal', label: 'Crystal Foil', cost: 120, premium: true },
  { id: 'oilslick', label: 'Oilslick Foil', cost: 150, premium: true },
];

export type ActiveWindow =
  | null
  | { type: 'scenario' }
  | { type: 'arena'; fromScenario?: boolean }
  | { type: 'coliseum'; fromScenario?: boolean }
  | { type: 'deck' }
  | { type: 'status' }
  | { type: 'packs' }
  | { type: 'skills' }
  | { type: 'quests' }
  | { type: 'alert' }
  | { type: 'settings' };

export interface ShadowCard {
  id: string;
  name: string;
  rarity: CardRarity;
  cost: number;
  power: string;
  atk: number;
  def: number;
  special: CardSpecial;
  penaltyTag?: string;
  equipped: boolean;
}

export interface PlayerState {
  username: string;
  rank: 'E' | 'D' | 'C' | 'B' | 'A' | 'S' | 'ASCENDED';
  level: number;
  xp: number;
  xpMax: number;
  atk: number;
  def: number;
  cores: number;
  insight: number;
  maxInsight: number;
  streak: number;
  watchers: number;
  scenarioDay: number;
  scenarioTotalDays: number;
  scenarioTitle: string;
  hiddenRuleRevealed: boolean;
  hiddenRuleText: string;
  selectedStance: ArenaStance;
  lastDuelResult: string | null;
  scanlinesEnabled: boolean;
  particlesEnabled: boolean;
  deck: ShadowCard[];
  unlockedFoils: CardFoilId[];
  equippedFoil: CardFoilId;
}

export interface TelegramWebApp {
  ready: () => void;
  expand: () => void;
  disableVerticalSwipes?: () => void;
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
  initDataUnsafe?: {
    user?: {
      username?: string;
      first_name?: string;
    };
  };
}

export const INITIAL_DECK: ShadowCard[] = [
  {
    id: 'c1',
    name: 'Igris, Blood-Red',
    rarity: 'SHADOW',
    cost: 4,
    power: 'ATK 18',
    atk: 6,
    def: 3,
    special: 'Double Attack',
    penaltyTag: 'FROZEN -20%',
    equipped: true,
  },
  {
    id: 'c2',
    name: 'Shadow Extraction',
    rarity: 'EPIC',
    cost: 2,
    power: 'DRAIN',
    atk: 4,
    def: 3,
    special: 'Drain',
    equipped: true,
  },
  {
    id: 'c3',
    name: "Ruler's Authority",
    rarity: 'RARE',
    cost: 3,
    power: 'CTRL',
    atk: 3,
    def: 5,
    special: 'Shield',
    equipped: true,
  },
  {
    id: 'c4',
    name: 'Steel Fang Wolf',
    rarity: 'COMMON',
    cost: 1,
    power: 'ATK 7',
    atk: 4,
    def: 2,
    special: 'Pierce',
    equipped: false,
  },
  {
    id: 'c5',
    name: 'Crimson Elixir',
    rarity: 'RARE',
    cost: 2,
    power: 'HEAL',
    atk: 2,
    def: 4,
    special: 'Heal',
    equipped: false,
  },
];

export const INITIAL_PLAYER_STATE: PlayerState = {
  username: '@SungJin',
  rank: 'E',
  level: 1,
  xp: 35,
  xpMax: 100,
  atk: 14,
  def: 11,
  cores: 120,
  insight: 2,
  maxInsight: 3,
  streak: 3,
  watchers: 3,
  scenarioDay: 3,
  scenarioTotalDays: 7,
  scenarioTitle: 'THE CRIMSON GATE',
  hiddenRuleRevealed: false,
  hiddenRuleText: 'Shadow & Turn 3 strikes deal +2 escalation damage.',
  selectedStance: 'Balanced',
  lastDuelResult: null,
  scanlinesEnabled: true,
  particlesEnabled: true,
  deck: INITIAL_DECK,
  unlockedFoils: ['none'],
  equippedFoil: 'none',
};

export interface ParticleSeed {
  id: number;
  leftPct: number;
  topPct: number;
  durationSec: number;
  delaySec: number;
  sizePx: number;
  tint: 'purple' | 'cyan' | 'amber';
  angleDeg: number;
  radiusPx: number;
}

export const SYSTEM_PARTICLES: ParticleSeed[] = Array.from({ length: 6 }, (_, idx) => ({
  id: idx,
  leftPct: 10 + ((idx * 17) % 80),
  topPct: 18 + ((idx * 23) % 64),
  durationSec: 10 + (idx % 3) * 2.5,
  delaySec: -((idx * 1.8) % 9),
  sizePx: 2 + (idx % 2),
  tint: idx % 3 === 0 ? 'amber' : idx % 2 === 0 ? 'cyan' : 'purple',
  angleDeg: Math.round((idx * 360) / 6 + (idx % 2) * 14),
  radiusPx: 112 + (idx % 3) * 22,
}));

export interface VortexStreamSeed {
  id: number;
  d: string;
  palette: 'cyan' | 'violet' | 'crimson';
  strokeWidth: number;
  opacity: number;
  durationSec: number;
  delaySec: number;
}

function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export const BLACK_HOLE_VORTEX_STREAMS: VortexStreamSeed[] = Array.from(
  { length: 14 },
  (_, idx) => {
    const cx = 200;
    const cy = 220;
    const r1 = seededUnit(idx * 3 + 1);
    const r2 = seededUnit(idx * 3 + 2);
    const r3 = seededUnit(idx * 3 + 3);
    const angle = (idx / 14) * Math.PI * 2 + (r1 - 0.5) * 0.28;
    const outerRadius = 138 + r2 * 76;
    const startX = cx + Math.cos(angle) * outerRadius;
    const startY = cy + Math.sin(angle) * (outerRadius * 1.05);
    const cp1Angle = angle - (1.35 + r3 * 0.4);
    const cp1Radius = outerRadius * (0.68 + r1 * 0.12);
    const cp1x = cx + Math.cos(cp1Angle) * cp1Radius;
    const cp1y = cy + Math.sin(cp1Angle) * (cp1Radius * 1.03);
    const cp2Angle = angle - (0.55 + r2 * 0.3);
    const cp2Radius = outerRadius * (0.28 + r3 * 0.1);
    const cp2x = cx + Math.cos(cp2Angle) * cp2Radius;
    const cp2y = cy + Math.sin(cp2Angle) * (cp2Radius * 1.02);

    const palette: VortexStreamSeed['palette'] =
      idx % 5 === 0 ? 'crimson' : idx % 2 === 0 ? 'cyan' : 'violet';

    return {
      id: idx,
      d: `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${cx} ${cy}`,
      palette,
      strokeWidth: Number((0.9 + r1 * 0.7).toFixed(2)),
      opacity: Number((0.42 + r2 * 0.34).toFixed(2)),
      durationSec: Number((12 + r3 * 6).toFixed(2)),
      delaySec: Number((-(r1 * 8)).toFixed(2)),
    };
  },
);

export function getCappedDevicePixelRatio(rawDpr = 1, deviceMemoryGb?: number): number {
  if (!Number.isFinite(rawDpr) || rawDpr <= 1) return 1;
  if (typeof deviceMemoryGb === 'number' && deviceMemoryGb <= 4) return 1;
  return Math.min(1, rawDpr);
}

export function initTelegramMiniApp(tg?: TelegramWebApp): string | null {
  if (!tg) return null;
  tg.ready();
  tg.expand();
  if (tg.disableVerticalSwipes) {
    tg.disableVerticalSwipes();
  }
  tg.setHeaderColor?.('#05060C');
  tg.setBackgroundColor?.('#05060C');
  const user = tg.initDataUnsafe?.user;
  if (user?.username) return `@${user.username}`;
  if (user?.first_name) return user.first_name;
  return null;
}

export function revealHiddenRule(state: PlayerState): PlayerState {
  if (state.hiddenRuleRevealed || state.insight <= 0) {
    return state;
  }
  return {
    ...state,
    insight: state.insight - 1,
    hiddenRuleRevealed: true,
  };
}

export function advanceScenarioDay(state: PlayerState): PlayerState {
  const nextDay =
    state.scenarioDay >= state.scenarioTotalDays ? 1 : state.scenarioDay + 1;
  const rawXp = state.xp + 30;
  const leveledUp = rawXp >= state.xpMax;
  return {
    ...state,
    scenarioDay: nextDay,
    cores: state.cores + 15,
    streak: state.streak + 1,
    level: leveledUp ? state.level + 1 : state.level,
    xp: leveledUp ? rawXp - state.xpMax : rawXp,
  };
}

export function openQuickPack(state: PlayerState, cost = 40): PlayerState {
  if (state.cores < cost) return state;
  return {
    ...state,
    cores: state.cores - cost,
    insight: Math.min(state.maxInsight, state.insight + 1),
  };
}

export function lockArenaStance(state: PlayerState, stance: ArenaStance): PlayerState {
  const reward = stance === 'Defensive' ? 35 : stance === 'Balanced' ? 25 : 40;
  const rawXp = state.xp + 20;
  const leveledUp = rawXp >= state.xpMax;
  return {
    ...state,
    selectedStance: stance,
    cores: state.cores + reward,
    streak: state.streak + 1,
    level: leveledUp ? state.level + 1 : state.level,
    xp: leveledUp ? rawXp - state.xpMax : rawXp,
    lastDuelResult: `${stance} Stance locked vs @Vex (Aggro).`,
  };
}

export function applyColiseumOutcome(
  state: PlayerState,
  opts: {
    won: boolean;
    coresDelta: number;
    xpDelta: number;
    fromScenario?: boolean;
  },
): PlayerState {
  const rawXp = state.xp + opts.xpDelta;
  const leveledUp = rawXp >= state.xpMax;
  const nextDay =
    opts.won && opts.fromScenario
      ? state.scenarioDay >= state.scenarioTotalDays
        ? 1
        : state.scenarioDay + 1
      : state.scenarioDay;

  return {
    ...state,
    cores: Math.max(0, state.cores + opts.coresDelta),
    xp: leveledUp ? rawXp - state.xpMax : rawXp,
    level: leveledUp ? state.level + 1 : state.level,
    streak: opts.won ? state.streak + 1 : 0,
    scenarioDay: nextDay,
    lastDuelResult: opts.won
      ? `Victory vs @Vex! +${opts.coresDelta} Cores · +${opts.xpDelta} XP`
      : `Defeated by @Vex. +${opts.xpDelta} XP`,
  };
}

export function extractAndEquipShadow(
  state: PlayerState,
  extracted: ShadowCard,
): PlayerState {
  const withoutDup = state.deck.filter((c) => c.id !== extracted.id);
  const equippedCount = withoutDup.filter((c) => c.equipped).length;
  const normalizedDeck =
    equippedCount >= 3
      ? withoutDup.map((c, idx) => (idx === 0 ? { ...c, equipped: false } : c))
      : withoutDup;

  return {
    ...state,
    deck: [{ ...extracted, equipped: true }, ...normalizedDeck],
  };
}

export function toggleDeckCard(state: PlayerState, cardId: string): PlayerState {
  const equippedCount = state.deck.filter((c) => c.equipped).length;
  return {
    ...state,
    deck: state.deck.map((card) => {
      if (card.id !== cardId) return card;
      if (!card.equipped && equippedCount >= 3) return card;
      if (card.equipped && equippedCount <= 1) return card;
      return { ...card, equipped: !card.equipped };
    }),
  };
}

export function sacrificeDeckCard(
  state: PlayerState,
  cardId: string,
): { nextState: PlayerState; sacrificed: ShadowCard | null; coresGained: number } {
  if (state.deck.length <= 1) {
    return { nextState: state, sacrificed: null, coresGained: 0 };
  }
  const target = state.deck.find((c) => c.id === cardId);
  if (!target) {
    return { nextState: state, sacrificed: null, coresGained: 0 };
  }
  const coresGained = target.rarity === 'SHADOW' ? 35 : 25;
  const remaining = state.deck.filter((c) => c.id !== cardId);
  const hasEquipped = remaining.some((c) => c.equipped);
  const normalized = hasEquipped
    ? remaining
    : remaining.map((c, idx) => (idx === 0 ? { ...c, equipped: true } : c));

  return {
    nextState: {
      ...state,
      cores: state.cores + coresGained,
      deck: normalized,
    },
    sacrificed: target,
    coresGained,
  };
}

export function unlockOrEquipFoil(
  state: PlayerState,
  foilId: CardFoilId,
): { nextState: PlayerState; unlockedNow: boolean; error?: string } {
  const catalogEntry = CARD_FOIL_CATALOG.find((f) => f.id === foilId);
  if (!catalogEntry) {
    return { nextState: state, unlockedNow: false, error: 'Unknown foil.' };
  }
  const unlockedList = state.unlockedFoils ?? ['none'];
  if (unlockedList.includes(foilId)) {
    return {
      nextState: { ...state, equippedFoil: foilId },
      unlockedNow: false,
    };
  }
  if (state.cores < catalogEntry.cost) {
    return {
      nextState: state,
      unlockedNow: false,
      error: `Need ${catalogEntry.cost} Cores to unlock ${catalogEntry.label}.`,
    };
  }
  return {
    nextState: {
      ...state,
      cores: state.cores - catalogEntry.cost,
      unlockedFoils: [...unlockedList, foilId],
      equippedFoil: foilId,
    },
    unlockedNow: true,
  };
}

export function getActiveDockTab(win: ActiveWindow): NavTab {
  if (!win) return 'base';
  if (win.type === 'arena' || win.type === 'coliseum') return 'arena';
  if (win.type === 'deck') return 'deck';
  if (win.type === 'status') return 'profile';
  return 'base';
}
