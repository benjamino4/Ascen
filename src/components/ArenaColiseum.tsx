import React, { useEffect, useRef, useState } from 'react';
import {
  advanceAfterClash,
  commitPlayerMove,
  completeAriseExtraction,
  createInitialColiseumState,
  resolveClashTurn,
  triggerAriseShatter,
  type BattleAction,
  type ColiseumDuelState,
} from '../arenaEngine';
import {
  applyColiseumOutcome,
  extractAndEquipShadow,
  type CardSpecial,
  type PlayerState,
} from '../gameState';
import {
  ChannelEyeIcon,
  CloseRuneIcon,
  GuardShieldIcon,
  RankCrestShield,
  ShieldBarrierFxSvg,
  StrikeSwordIcon,
  VexBossCrestSvg,
} from '../icons';
import {
  ArenaBoard25D,
  ArenaSpecialFxOverlay,
  HpArcGauge,
} from './ArenaBoardSvg';
import { RpgCard } from './RpgCard';
import { TornPaperRip } from './TornPaperRip';

interface ArenaColiseumProps {
  player: PlayerState;
  setPlayer: React.Dispatch<React.SetStateAction<PlayerState>>;
  fromScenario?: boolean;
  onClose: () => void;
  onNotice: (msg: string) => void;
}

const TURN_TIMER_SECONDS = 15;
const TELEGRAPH_DURATION_MS = 1000;
const CLASH_DURATION_MS = 1700;

function getCompatibleAction(special: CardSpecial): BattleAction {
  if (special === 'Pierce' || special === 'Double Attack') return 'STRIKE';
  if (special === 'Shield') return 'GUARD';
  return 'CHANNEL';
}

/**
 * Sunken carved stone card socket recessed directly into the obsidian playmat
 * with deep dark AO walls inside (NOT a raised floating card).
 */
const CarvedVesselSocket: React.FC<{
  label: string;
  side: 'opponent' | 'player';
  active?: boolean;
}> = ({ label, side, active = false }) => {
  const isOpp = side === 'opponent';
  const inlayColor = active ? '#EF4444' : isOpp ? '#F59E0B' : '#06B6D4';
  const farRimColor = active
    ? 'rgba(239, 68, 68, 0.45)'
    : isOpp
      ? 'rgba(245, 158, 11, 0.36)'
      : 'rgba(6, 182, 212, 0.36)';
  const plaqueBg = isOpp
    ? 'linear-gradient(180deg, #3A170A 0%, #110603 100%)'
    : 'linear-gradient(180deg, #072A42 0%, #030B14 100%)';

  return (
    <div
      className="rpg-chamfer-sm relative w-[92px] h-[124px] p-[2px] flex items-center justify-center"
      style={{
        background: '#020307',
        borderTop: '1.5px solid #010204',
        borderLeft: '1.5px solid #010204',
        borderBottom: `1px solid ${farRimColor}`,
        borderRight: `1px solid ${farRimColor}`,
      }}
    >
      <div
        className="rpg-chamfer-sm relative w-full h-full flex flex-col items-center justify-between overflow-hidden pb-2 pt-2"
        style={{
          background: isOpp
            ? 'linear-gradient(160deg, #040305 0%, #110908 62%, #070406 100%)'
            : 'linear-gradient(160deg, #03060C 0%, #071220 62%, #040810 100%)',
        }}
      >
        {/* Sunken Trench Inner AO Drop Walls + Carved Floor Glyph */}
        <svg
          viewBox="0 0 88 120"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          {/* Deep Top & Left Inner Trench AO Drop Walls */}
          <polygon points="0,0 88,0 80,10 10,10 0,14" fill="#010103" fillOpacity="0.98" />
          <polygon points="0,0 10,10 10,110 0,120" fill="#010103" fillOpacity="0.92" />
          {/* Subtle Far-Wall Inner Rim Catch (Bottom & Right) */}
          <polygon points="88,0 88,120 82,114 82,8" fill={inlayColor} fillOpacity="0.16" />
          <polygon points="0,120 88,120 82,114 8,114" fill={inlayColor} fillOpacity="0.18" />

          {/* Recessed Carved Hexagonal Socket Rune on Trench Floor */}
          <polygon points="44,20 66,33 66,67 44,80 22,67 22,33" fill="#020205" />
          <polygon
            points="44,24 62,35 62,65 44,76 26,65 26,35"
            fill={inlayColor}
            fillOpacity={active ? 0.24 : 0.1}
          />
          <polygon
            points="44,34 54,50 44,66 34,50"
            fill={inlayColor}
            fillOpacity={active ? 0.65 : 0.28}
          />
        </svg>

        <span aria-hidden="true" className="h-1" />

        {/* Engraved Metal Floor Plaque Set Into Bottom of Socket Trench */}
        <div className="relative z-10">
          <div
            className="relative w-[78px] border-t border-l border-[#E6F5FF]/35 border-r border-b border-black/95 px-1 py-[3px] text-center rpg-chamfer-sm"
            style={{ background: plaqueBg }}
          >
            <span
              className={`block font-mono text-[6px] font-black tracking-wider uppercase leading-none whitespace-nowrap ${
                active ? 'text-[#FCA5A5]' : isOpp ? 'text-[#FDE68A]/90' : 'text-[#A5F3FC]/90'
              }`}
            >
              {label}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ArenaColiseum: React.FC<ArenaColiseumProps> = ({
  player,
  setPlayer,
  fromScenario = false,
  onClose,
  onNotice,
}) => {
  const [duel, setDuel] = useState<ColiseumDuelState>(() =>
    createInitialColiseumState(player.selectedStance, player.deck),
  );
  const [secondsLeft, setSecondsLeft] = useState<number>(TURN_TIMER_SECONDS);
  const [shadowTearActive, setShadowTearActive] = useState(false);
  const outcomeAppliedRef = useRef(false);

  // Escape key exits back to Base
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  // 15s countdown timer during PLAYER_TURN (timeout auto-selects GUARD)
  useEffect(() => {
    if (duel.phase !== 'PLAYER_TURN') return;
    setSecondsLeft(TURN_TIMER_SECONDS);

    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setDuel((cur) =>
            cur.phase === 'PLAYER_TURN'
              ? commitPlayerMove(cur, cur.selectedCardId, 'GUARD')
              : cur,
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [duel.phase, duel.turn]);

  // 1s Opponent Telegraph (player card slammed into YOUR VESSEL) -> Clash Resolve
  useEffect(() => {
    if (duel.phase !== 'OPPONENT_TELEGRAPH') return;
    const t = window.setTimeout(() => {
      setDuel((cur) => resolveClashTurn(cur));
    }, TELEGRAPH_DURATION_MS);
    return () => window.clearTimeout(t);
  }, [duel.phase]);

  // Clash Resolve -> Next Turn / Duel End (plus Shadow Card tear-away after peak)
  useEffect(() => {
    if (duel.phase !== 'CLASH_RESOLVE') {
      setShadowTearActive(false);
      return;
    }
    const isShadowClash = duel.lastClash?.playerCard.rarity === 'SHADOW';
    const tearTimer = isShadowClash
      ? window.setTimeout(() => setShadowTearActive(true), 880)
      : null;
    const t = window.setTimeout(() => {
      setDuel((cur) => advanceAfterClash(cur));
    }, CLASH_DURATION_MS);
    return () => {
      if (tearTimer !== null) window.clearTimeout(tearTimer);
      window.clearTimeout(t);
    };
  }, [duel.phase, duel.lastClash]);

  // Apply XP / Cores / Scenario Day once when DUEL_END is reached
  useEffect(() => {
    if (duel.phase !== 'DUEL_END' || outcomeAppliedRef.current) return;
    outcomeAppliedRef.current = true;
    const won = duel.winner === 'PLAYER';
    setPlayer((prev) =>
      applyColiseumOutcome(prev, {
        won,
        coresDelta: duel.coresReward,
        xpDelta: duel.xpReward,
        fromScenario,
      }),
    );
  }, [duel.phase, duel.winner, duel.coresReward, duel.xpReward, fromScenario, setPlayer]);

  // ARISE Shatter -> Extracted Shadow Card
  useEffect(() => {
    if (duel.phase !== 'ARISE_SHATTER') return;
    const t = window.setTimeout(() => {
      setDuel((cur) => completeAriseExtraction(cur));
    }, 850);
    return () => window.clearTimeout(t);
  }, [duel.phase]);

  const handleActionClick = (action: BattleAction) => {
    if (duel.phase !== 'PLAYER_TURN') return;
    setDuel((cur) => commitPlayerMove(cur, cur.selectedCardId, action));
  };

  const handleCardTap = (cardId: string, cardSpecial: CardSpecial) => {
    if (duel.phase !== 'PLAYER_TURN') return;
    if (duel.selectedCardId === cardId) {
      const action = getCompatibleAction(cardSpecial);
      setDuel((cur) => commitPlayerMove(cur, cardId, action));
      return;
    }
    setDuel((cur) => ({
      ...cur,
      selectedCardId: cardId,
    }));
  };

  const handleRestart = () => {
    outcomeAppliedRef.current = false;
    setDuel(createInitialColiseumState(player.selectedStance, player.deck));
  };

  const timerPct =
    duel.phase === 'PLAYER_TURN'
      ? Math.max(0, Math.min(1, secondsLeft / TURN_TIMER_SECONDS))
      : 0;
  const rightRingDeg = timerPct > 0.5 ? (timerPct - 0.5) * 360 : 0;
  const leftRingDeg = timerPct >= 0.5 ? 180 : timerPct * 360;
  const timerRingColor = secondsLeft <= 4 ? '#EF4444' : '#06B6D4';

  const escalationActive = duel.turn >= 3;
  const playerAwakened = duel.playerHp <= 3;
  const opponentAwakened = duel.opponentHp <= 3;
  const isResolving = duel.phase === 'CLASH_RESOLVE';
  const isTelegraph = duel.phase === 'OPPONENT_TELEGRAPH';
  const isActionLocked = isTelegraph || isResolving;

  const oppHit = isResolving && (duel.lastClash?.damageToOpponent ?? 0) > 0;
  const playerHit = isResolving && (duel.lastClash?.damageToPlayer ?? 0) > 0;

  const selectedHandCard =
    duel.playerHand.find((c) => c.id === duel.selectedCardId) ?? duel.playerHand[0];
  const recommendedAction = selectedHandCard
    ? getCompatibleAction(selectedHandCard.special)
    : null;

  const lowerSlotCard = isTelegraph
    ? duel.pendingPlayerCard
    : isResolving
      ? duel.lastClash?.playerCard ?? null
      : null;

  const upperSlotCard = isResolving ? duel.lastClash?.opponentCard ?? null : null;

  return (
    <div
      role="region"
      aria-label="Astral Coliseum Arena"
      data-testid="arena-screen"
      className="rpg-contain absolute inset-0 bottom-[58px] z-40 flex flex-col overflow-hidden bg-[#04050A] animate-window-enter"
    >
      {/* 1) OPPONENT HUD: FLOATING NAMEPLATE & CREST ANCHORED ABOVE TOP STONE LIP */}
      <header className="shrink-0 px-2.5 pt-1.5 pb-1 bg-gradient-to-b from-[#0E0913] to-[#05060C] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className={`relative shrink-0 ${oppHit ? 'animate-hit-flash' : ''}`}>
            {(isTelegraph || opponentAwakened) && (
              <div
                aria-hidden="true"
                className="animate-telegraph-pulse pointer-events-none absolute -inset-1 rounded-full border-2 border-[#EF4444]"
              />
            )}
            {oppHit && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-[#EF4444]/65"
              />
            )}
            {((isResolving && (duel.lastClash?.opponentShieldGranted ?? 0) > 0) ||
              duel.opponentShield > 0) && (
              <ShieldBarrierFxSvg
                tint="gold"
                className="pointer-events-none absolute -inset-2 z-20 w-14 h-14 opacity-85"
              />
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-[2.5px] translate-y-[3px] rounded-full bg-[#020206]/90"
            />
            <VexBossCrestSvg className="relative z-10 w-10 h-10" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black text-[#FEF3C7] truncate">@Vex</span>
              <span className="font-mono text-[8.5px] font-black text-[#F59E0B]">B-RANK</span>
            </div>
            <p className="font-mono text-[8px] font-bold text-[#FDBA74] uppercase tracking-wider truncate">
              {isTelegraph ? 'OPPONENT ACTING...' : 'AGGRO · UPSET +50%'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <HpArcGauge
            hp={duel.opponentHp}
            maxHp={duel.opponentMaxHp}
            side="opponent"
            shield={duel.opponentShield}
            awakened={opponentAwakened}
            hitFlash={oppHit}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Exit arena"
            className="w-7 h-7 flex items-center justify-center text-[#CBD5E1] hover:text-[#F8FAFC] active:scale-95 cursor-pointer"
          >
            <CloseRuneIcon className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* 2) FULL-BLEED PHYSICAL CARVED PLAYMAT (~60% HEIGHT, EDGE TO EDGE) */}
      <div className="relative flex-1 min-h-[290px] w-full overflow-hidden">
        <ArenaBoard25D
          turn={duel.turn}
          maxTurns={duel.maxTurns}
          combatTicker={duel.combatLog[0] ?? ''}
          escalationActive={escalationActive}
          playerAwakened={playerAwakened}
          opponentAwakened={opponentAwakened}
          shattering={duel.phase === 'ARISE_SHATTER'}
          shockwaveActive={isResolving}
          slamActive={isTelegraph}
        >
          {/* UPPER RECESSED SOCKET (OPPONENT VESSEL) */}
          <div className="relative flex items-center justify-center">
            {upperSlotCard && duel.lastClash ? (
              <div className="relative animate-opponent-streak -translate-x-[1.5px] -translate-y-[2.5px]">
                <RpgCard
                  name={upperSlotCard.name}
                  rarity={upperSlotCard.rarity}
                  atk={duel.lastClash.opponentFinalAtk}
                  def={duel.lastClash.opponentFinalDef}
                  special={upperSlotCard.special}
                  size="projection"
                />
                <div
                  className="animate-float-dmg absolute -right-10 top-1/2 -translate-y-1/2 font-mono text-xl font-black text-[#EF4444]"
                  style={{ textShadow: '0 2px 3px #000000' }}
                >
                  -{duel.lastClash.damageToOpponent}
                </div>
              </div>
            ) : (
              <CarvedVesselSocket
                label={isTelegraph ? 'INCOMING...' : 'OPPONENT VESSEL'}
                side="opponent"
                active={isTelegraph}
              />
            )}
          </div>

          {/* CENTER CLASH DIVIDER OVER HEX MEDALLION */}
          <div className="relative z-20 h-[26px] flex items-center justify-center">
            {isTelegraph && (
              <div className="px-3 py-0.5 bg-gradient-to-b from-[#450A0A] to-[#140407] border-2 border-[#EF4444] rpg-chamfer-sm animate-window-enter">
                <span className="font-mono text-[9.5px] font-black tracking-[0.16em] text-[#FCA5A5]">
                  OPPONENT ACTING...
                </span>
              </div>
            )}

            {isResolving && duel.lastClash && (
              <div className="flex items-center gap-1.5">
                {duel.lastClash.chainBonusLabel && (
                  <span className="px-1.5 py-0.5 bg-[#4C1D95] border border-[#FDE68A] rpg-chamfer-sm font-mono text-[8px] font-black text-[#FEF3C7]">
                    {duel.lastClash.chainBonusLabel}
                  </span>
                )}
                <div className="relative">
                  <div aria-hidden="true" className="absolute inset-0 translate-x-[2px] translate-y-[3px] bg-[#020206] rpg-chamfer-sm" />
                  <div className="relative px-3 py-0.5 bg-gradient-to-b from-[#252147] via-[#121026] to-[#060812] border-t border-l border-[#E6F5FF]/85 border-r-2 border-b-2 border-[#78350F] rpg-chamfer-sm flex items-center gap-2">
                    <span className="font-mono text-[11px] font-black text-[#67E8F9] tabular-nums">
                      ATK {duel.lastClash.playerFinalAtk}
                    </span>
                    <span className="rpg-engraved-title text-xs font-black text-[#FDE68A]">VS</span>
                    <span className="font-mono text-[11px] font-black text-[#FDBA74] tabular-nums">
                      DEF {duel.lastClash.opponentFinalDef}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {duel.phase === 'PLAYER_TURN' && (
              <div className="relative">
                <div aria-hidden="true" className="absolute inset-0 translate-x-[1.5px] translate-y-[2px] bg-[#010205] rpg-chamfer-sm" />
                <div className="relative px-2.5 py-[2px] bg-[#090716]/95 border-t border-l border-[#E6F5FF]/45 border-r border-b border-black rpg-chamfer-sm">
                  <span className="font-mono text-[7.5px] font-black tracking-[0.22em] text-[#DDD6FE] uppercase">
                    CLASH ZONE
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* LOWER RECESSED SOCKET (YOUR VESSEL) — Slotted Card Sits Raised With Cast Shadow */}
          <div className="relative flex items-center justify-center">
            {lowerSlotCard ? (
              <div className={`relative -translate-x-[1.5px] -translate-y-[2.5px] ${isTelegraph ? 'animate-card-slam' : ''}`}>
                {isResolving && shadowTearActive && lowerSlotCard.rarity === 'SHADOW' ? (
                  <TornPaperRip
                    direction="left-to-right"
                    tone="cream"
                    roughness={72}
                    durationMs={760}
                    fromSlot={
                      <RpgCard
                        name={lowerSlotCard.name}
                        rarity={lowerSlotCard.rarity}
                        atk={duel.lastClash ? duel.lastClash.playerFinalAtk : lowerSlotCard.atk}
                        def={duel.lastClash ? duel.lastClash.playerFinalDef : lowerSlotCard.def}
                        special={lowerSlotCard.special}
                        penaltyTag={lowerSlotCard.penaltyTag}
                        foil={player.equippedFoil}
                        size="projection"
                      />
                    }
                    toSlot={<CarvedVesselSocket label="YOUR VESSEL" side="player" />}
                  />
                ) : (
                  <RpgCard
                    name={lowerSlotCard.name}
                    rarity={lowerSlotCard.rarity}
                    atk={isResolving && duel.lastClash ? duel.lastClash.playerFinalAtk : lowerSlotCard.atk}
                    def={isResolving && duel.lastClash ? duel.lastClash.playerFinalDef : lowerSlotCard.def}
                    special={lowerSlotCard.special}
                    penaltyTag={lowerSlotCard.penaltyTag}
                    foil={player.equippedFoil}
                    size="projection"
                  />
                )}
                {isResolving && duel.lastClash && (
                  <div
                    className="animate-float-dmg absolute -left-11 top-1/2 -translate-y-1/2 font-mono text-lg font-black text-[#FCA5A5] whitespace-nowrap"
                    style={{ textShadow: '0 2px 3px #000000' }}
                  >
                    -{duel.lastClash.damageToPlayer}
                    {duel.lastClash.playerHeal > 0 && (
                      <span className="block text-sm text-[#34D399]">
                        +{duel.lastClash.playerHeal}
                      </span>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <CarvedVesselSocket label="YOUR VESSEL" side="player" />
            )}
          </div>

          {/* SOLID SVG CLASH EXPLOSION, LANCE, RIBBONS, TENDRILS & SHIELD FX */}
          {isResolving && duel.lastClash && (
            <ArenaSpecialFxOverlay
              activeSpecials={duel.lastClash.activeSpecials}
              playerShieldGranted={duel.lastClash.playerShieldGranted}
              opponentShieldGranted={duel.lastClash.opponentShieldGranted}
            />
          )}
        </ArenaBoard25D>

        {/* DUEL END VICTORY / DEFEAT OVERLAY */}
        {duel.phase === 'DUEL_END' && (
          <div className="absolute inset-0 z-35 bg-[#060914]/96 flex flex-col items-center justify-center p-3 text-center gap-2 animate-window-enter">
            <span className="font-mono text-[10px] font-black tracking-[0.24em] text-[#FDE68A]">
              {duel.winner === 'PLAYER' ? 'E-RANK UPSET VICTORY' : 'ARENA DEFEAT'}
            </span>
            <h2 className="rpg-engraved-title text-2xl font-black tracking-widest text-[#F8FAFC] uppercase">
              {duel.winner === 'PLAYER' ? 'VICTORY' : 'DEFEATED'}
            </h2>
            <p className="font-mono text-xs font-bold text-[#67E8F9] tabular-nums">
              +{duel.coresReward} CORES · +{duel.xpReward} XP
            </p>
            <div className="flex items-center gap-2 pt-1">
              {duel.winner === 'PLAYER' ? (
                <button
                  type="button"
                  onClick={() => setDuel((cur) => triggerAriseShatter(cur))}
                  className="rpg-bevel-cta relative overflow-hidden px-6 h-11 bg-gradient-to-r from-[#5B21B6] via-[#8B5CF6] to-[#4338CA] font-mono text-xs font-black tracking-[0.22em] text-[#F8FAFC] uppercase cursor-pointer"
                >
                  ARISE
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRestart}
                  className="rpg-bevel-cta px-5 h-11 bg-gradient-to-r from-[#991B1B] to-[#EF4444] font-mono text-xs font-black tracking-[0.18em] text-[#F8FAFC] uppercase cursor-pointer"
                >
                  RETRY DUEL
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rpg-chamfer-sm px-4 h-11 bg-[#0B0E18] border border-slate-600 font-mono text-xs font-black text-[#CBD5E1] uppercase cursor-pointer"
              >
                RETURN
              </button>
            </div>
          </div>
        )}

        {/* ARISE SHATTER / TORN-PAPER-RIP EXTRACTION */}
        {duel.phase === 'ARISE_SHATTER' && (
          <div className="absolute inset-0 z-40 bg-[#060914]/92 flex flex-col items-center justify-center gap-2 text-center">
            {duel.extractedShadow && (
              <TornPaperRip
                direction="left-to-right"
                tone="cream"
                roughness={72}
                durationMs={800}
                fromSlot={
                  <RpgCard
                    name={duel.extractedShadow.name}
                    rarity="COMMON"
                    atk={duel.extractedShadow.atk}
                    def={duel.extractedShadow.def}
                    special={duel.extractedShadow.special}
                    size="projection"
                    drained
                  />
                }
                toSlot={
                  <RpgCard
                    name={duel.extractedShadow.name}
                    rarity="SHADOW"
                    atk={duel.extractedShadow.atk}
                    def={duel.extractedShadow.def}
                    special={duel.extractedShadow.special}
                    penaltyTag="FROZEN -20%"
                    foil={player.equippedFoil}
                    size="projection"
                  />
                }
              />
            )}
            <p className="font-mono text-xs font-black tracking-[0.22em] text-[#C4B5FD]">
              EXTRACTING SHADOW...
            </p>
          </div>
        )}

        {duel.phase === 'ARISE_EXTRACTED' && duel.extractedShadow && (
          <div className="absolute inset-0 z-40 bg-[#060914]/96 flex flex-col items-center justify-center p-2 text-center gap-2 animate-window-enter">
            <span className="font-mono text-[10px] font-black tracking-[0.22em] text-[#C4B5FD]">
              SHADOW EXTRACTED
            </span>
            <div className="animate-arise-erupt">
              <RpgCard
                name={duel.extractedShadow.name}
                rarity="SHADOW"
                atk={duel.extractedShadow.atk}
                def={duel.extractedShadow.def}
                special={duel.extractedShadow.special}
                penaltyTag="FROZEN -20%"
                foil={player.equippedFoil}
                size="projection"
              />
            </div>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  const extracted = duel.extractedShadow!;
                  setPlayer((prev) => extractAndEquipShadow(prev, extracted));
                  onNotice(`Shadow Extracted & Equipped: ${extracted.name}`);
                  onClose();
                }}
                className="rpg-bevel-cta px-4 h-10 bg-gradient-to-r from-[#6D28D9] to-[#8B5CF6] font-mono text-[10.5px] font-black tracking-widest text-[#F8FAFC] uppercase cursor-pointer"
              >
                EQUIP SHADOW
              </button>
              <button
                type="button"
                onClick={() => {
                  onNotice(`Victory vs @Vex · +${duel.coresReward} Cores`);
                  onClose();
                }}
                className="rpg-chamfer-sm px-4 h-10 bg-[#0B0E18] border border-slate-600 font-mono text-[10.5px] font-black tracking-widest text-[#CBD5E1] uppercase cursor-pointer"
              >
                CONTINUE
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3) PLAYER HUD + 15s TIMER RING + FORGED METALLIC ACTION ROW ANCHORED TO BOTTOM STONE LIP */}
      <div className="shrink-0 px-2.5 pt-1 pb-0.5 bg-gradient-to-b from-[#080C17] to-[#04050A] flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className={`relative w-9 h-9 flex items-center justify-center shrink-0 ${playerHit ? 'animate-hit-flash' : ''}`}>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border border-white/20"
              />
              {duel.phase === 'PLAYER_TURN' && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{ clipPath: 'inset(0 0 0 50%)' }}
                  >
                    <div
                      className="w-full h-full transition-transform duration-500 linear"
                      style={{ transform: `rotate(${rightRingDeg}deg)` }}
                    >
                      <div
                        className="w-1/2 h-full rounded-l-full border-2 border-r-0"
                        style={{ borderColor: timerRingColor }}
                      />
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{ clipPath: 'inset(0 50% 0 0)' }}
                  >
                    <div
                      className="w-full h-full transition-transform duration-500 linear"
                      style={{ transform: `rotate(${leftRingDeg}deg)` }}
                    >
                      <div
                        className="ml-[50%] w-1/2 h-full rounded-r-full border-2 border-l-0"
                        style={{ borderColor: timerRingColor }}
                      />
                    </div>
                  </div>
                </>
              )}
              {playerAwakened && (
                <div
                  aria-hidden="true"
                  className="animate-telegraph-pulse pointer-events-none absolute -inset-0.5 rounded-full border-2 border-[#EF4444]"
                />
              )}
              {playerHit && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-[#EF4444]/60"
                />
              )}
              {((isResolving && (duel.lastClash?.playerShieldGranted ?? 0) > 0) ||
                duel.playerShield > 0) && (
                <ShieldBarrierFxSvg
                  tint="cyan"
                  className="pointer-events-none absolute -inset-2 z-20 w-13 h-13 opacity-85"
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 translate-x-[2.5px] translate-y-[3px] rounded-full bg-[#020206]/90"
              />
              <RankCrestShield rank={player.rank} className="relative z-10 w-6 h-7" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-black text-[#F8FAFC] truncate">{player.username}</span>
                <span
                  aria-label={`Turn timer ${secondsLeft} seconds`}
                  className={`font-mono text-[9px] font-black tabular-nums ${
                    duel.phase !== 'PLAYER_TURN'
                      ? 'text-[#FDE68A]'
                      : secondsLeft <= 4
                        ? 'text-[#EF4444]'
                        : 'text-[#67E8F9]'
                  }`}
                >
                  {duel.phase === 'PLAYER_TURN' ? `${secondsLeft}s` : 'LOCKED'}
                </span>
              </div>
              <p className="font-mono text-[8px] font-bold text-[#C4B5FD] uppercase tracking-wider truncate">
                {duel.playerStance} STANCE
              </p>
            </div>
          </div>

          <HpArcGauge
            hp={duel.playerHp}
            maxHp={duel.playerMaxHp}
            side="player"
            shield={duel.playerShield}
            awakened={playerAwakened}
            hitFlash={playerHit}
          />
        </div>

        {/* Tight Forged Metallic Action Row: STRIKE / GUARD / CHANNEL */}
        <div className="grid grid-cols-3 gap-1.5">
          {(
            [
              {
                action: 'STRIKE' as BattleAction,
                label: 'STRIKE',
                sub: '+2 ATK',
                Icon: StrikeSwordIcon,
                baseStyle: 'border-t-[#E6F5FF]/70 border-l-[#F97316] border-r-[#7C2D12] border-b-[#450A0A] from-[#6C200E] via-[#2A0B06] to-[#0B0605] text-[#FED7AA]',
                activeStyle: 'border-[#FDE68A] ring-1 ring-[#FDE68A] scale-[1.03]',
              },
              {
                action: 'GUARD' as BattleAction,
                label: 'GUARD',
                sub: '+3 DEF',
                Icon: GuardShieldIcon,
                baseStyle: 'border-t-[#E6F5FF]/75 border-l-[#06B6D4] border-r-[#0E7490] border-b-[#041422] from-[#0E486B] via-[#072033] to-[#040B14] text-[#CFFAFE]',
                activeStyle: 'border-[#67E8F9] ring-1 ring-[#67E8F9] scale-[1.03]',
              },
              {
                action: 'CHANNEL' as BattleAction,
                label: 'CHANNEL',
                sub: '+1/+1',
                Icon: ChannelEyeIcon,
                baseStyle: 'border-t-[#E6F5FF]/70 border-l-[#8B5CF6] border-r-[#4C1D95] border-b-[#1E0840] from-[#471894] via-[#1E0A45] to-[#080514] text-[#EDE9FE]',
                activeStyle: 'border-[#DDD6FE] ring-1 ring-[#DDD6FE] scale-[1.03]',
              },
            ] as const
          ).map(({ action, label, sub, Icon, baseStyle, activeStyle }) => {
            const isChosen = isActionLocked && duel.selectedAction === action;
            const isDimmed = isActionLocked && duel.selectedAction !== action;
            const isCompatible =
              duel.phase === 'PLAYER_TURN' && recommendedAction === action;

            return (
              <div key={action} className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-x-[2px] translate-y-[3px] bg-[#020206]/90 rpg-chamfer-sm"
                />
                <button
                  type="button"
                  disabled={duel.phase !== 'PLAYER_TURN'}
                  onClick={() => handleActionClick(action)}
                  className={`rpg-chamfer-sm relative w-full h-9 px-2 bg-gradient-to-b border-2 flex items-center justify-center gap-1.5 transition-transform active:scale-95 cursor-pointer ${baseStyle} ${
                    isChosen
                      ? activeStyle
                      : isDimmed
                        ? 'opacity-35'
                        : isCompatible
                          ? 'ring-1 ring-[#FDE68A]/85'
                          : ''
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <div className="flex flex-col items-start leading-none">
                    <span className="font-mono text-[9.5px] font-black tracking-wider">{label}</span>
                    <span className="font-mono text-[7px] opacity-85">{sub}</span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4) FANNED 5-CARD COLLECTIBLE HAND BELOW BOTTOM STONE LIP (92x132px) */}
      <div
        aria-label="Player card hand"
        className="shrink-0 w-full pt-[24px] pb-2 bg-[#04050A] flex items-end justify-center overflow-visible"
      >
        <div className="flex items-end justify-center">
          {duel.playerHand.map((card, idx) => {
            const isSelected = duel.selectedCardId === card.id;
            const fanClass = isSelected
              ? 'rotate-0 translate-y-0 z-30'
              : idx === 0
                ? '-rotate-[5deg] translate-y-[6px] z-[11]'
                : idx === 1
                  ? '-rotate-[2.5deg] translate-y-[2px] z-[12]'
                  : idx === 2
                    ? 'rotate-0 translate-y-0 z-[13]'
                    : idx === 3
                      ? 'rotate-[2.5deg] translate-y-[2px] z-[14]'
                      : 'rotate-[5deg] translate-y-[6px] z-[15]';

            return (
              <button
                key={card.id}
                type="button"
                disabled={duel.phase !== 'PLAYER_TURN'}
                aria-label={`Select ${card.name} ATK ${card.atk} DEF ${card.def} ${card.special}`}
                aria-pressed={isSelected}
                onClick={() => handleCardTap(card.id, card.special)}
                className={`-ml-[24px] first:ml-0 cursor-pointer text-left transition-transform duration-150 ${fanClass}`}
              >
                <RpgCard
                  name={card.name}
                  rarity={card.rarity}
                  atk={card.atk}
                  def={card.def}
                  special={card.special}
                  penaltyTag={card.penaltyTag}
                  foil={player.equippedFoil}
                  size="hand"
                  selected={isSelected}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
