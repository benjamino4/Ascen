import React, { useState } from 'react';
import {
  CARD_FOIL_CATALOG,
  lockArenaStance,
  openQuickPack,
  revealHiddenRule,
  sacrificeDeckCard,
  toggleDeckCard,
  unlockOrEquipFoil,
  type ActiveWindow,
  type ArenaStance,
  type CardFoilId,
  type PlayerState,
} from '../gameState';
import {
  CoreShardIcon,
  CrimsonGateSigil,
  HeroRankCrestSvg,
  InsightGemIcon,
  LockedRunePadlockIcon,
  QuestsBurningScrollEmblem,
  SkillsConstellationEmblem,
  StanceAggressiveIcon,
  StanceBalancedIcon,
  StanceDefensiveIcon,
  SummonPackEmblem,
  VexBossCrestSvg,
} from '../icons';
import { ArenaColiseum } from './ArenaColiseum';
import { RpgCard } from './RpgCard';
import { SystemWindow } from './SystemWindow';
import { TornPaperRip } from './TornPaperRip';

const STANCES: Array<{
  id: ArenaStance;
  bonus: string;
  Icon: React.FC<{ className?: string }>;
  activeStyle: string;
}> = [
  {
    id: 'Aggressive',
    bonus: '+2 STRIKE ATK',
    Icon: StanceAggressiveIcon,
    activeStyle: 'border-[#EF4444] bg-[#EF4444]/25 text-[#F8FAFC]',
  },
  {
    id: 'Balanced',
    bonus: '+1/+1 CHANNEL',
    Icon: StanceBalancedIcon,
    activeStyle: 'border-[#8B5CF6] bg-[#8B5CF6]/25 text-[#F8FAFC]',
  },
  {
    id: 'Defensive',
    bonus: '+2 GUARD DEF',
    Icon: StanceDefensiveIcon,
    activeStyle: 'border-[#06B6D4] bg-[#06B6D4]/25 text-[#F8FAFC]',
  },
];

export const ActiveSystemWindowHost: React.FC<{
  activeWindow: Exclude<ActiveWindow, null>;
  player: PlayerState;
  setPlayer: React.Dispatch<React.SetStateAction<PlayerState>>;
  onOpenWindow: (win: ActiveWindow) => void;
  onClose: () => void;
  onNotice: (msg: string) => void;
}> = ({ activeWindow, player, setPlayer, onOpenWindow, onClose, onNotice }) => {
  const [draftStance, setDraftStance] = useState<ArenaStance>(player.selectedStance);
  const [tearingCardId, setTearingCardId] = useState<string | null>(null);

  if (activeWindow.type === 'coliseum') {
    return (
      <ArenaColiseum
        player={player}
        setPlayer={setPlayer}
        fromScenario={activeWindow.fromScenario}
        onClose={onClose}
        onNotice={onNotice}
      />
    );
  }

  if (activeWindow.type === 'scenario') {
    return (
      <SystemWindow
        title="[ SCENARIO STATUS ]"
        theme="scenario"
        onClose={onClose}
        backgroundSigil={<CrimsonGateSigil className="w-64 h-64" />}
      >
        <div className="py-1.5 flex flex-col items-center text-center gap-2">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#CBD5E1]">
            <span className="text-[#06B6D4] font-bold">GATE-03</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              DAY {player.scenarioDay} / {player.scenarioTotalDays}
            </span>
          </div>

          <h2 className="rpg-engraved-title text-[24px] leading-none font-black tracking-[0.08em] text-[#F8FAFC] uppercase">
            {player.scenarioTitle}
          </h2>
          <div className="rpg-energy-divider w-44" aria-hidden="true" />

          <div className="mt-1 px-4 py-2 bg-[#140A24]/92 border-t border-white/25 border-b border-[#8B5CF6]/65">
            <p className="font-mono text-xs font-extrabold tracking-wider text-[#E9D5FF]">
              HIDDEN RULE: {player.hiddenRuleRevealed ? player.hiddenRuleText : '???'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1.5" aria-label="Scenario days progress">
          {Array.from({ length: player.scenarioTotalDays }, (_, idx) => (
            <div
              key={idx}
              className={`h-2.5 -skew-x-[20deg] border ${
                idx < player.scenarioDay
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] border-[#DDD6FE]/80'
                  : 'bg-[#090B14] border-slate-700/80'
              }`}
            />
          ))}
        </div>

        <div className="flex flex-col gap-2.5 pt-1">
          <button
            type="button"
            disabled={player.hiddenRuleRevealed || player.insight <= 0}
            onClick={() => {
              setPlayer((prev) => revealHiddenRule(prev));
              onNotice('Hidden Rule deciphered (-1 Insight)');
            }}
            className="rpg-chamfer-sm rpg-liquid-glass h-11 px-3 border border-[#06B6D4]/45 flex items-center justify-center gap-2 font-mono text-xs font-black text-[#67E8F9] disabled:opacity-40 cursor-pointer"
          >
            <InsightGemIcon filled className="w-4 h-4" />
            <span>
              {player.hiddenRuleRevealed
                ? 'RULE REVEALED'
                : 'Spend 1 Insight ◆ to Reveal Rule'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenWindow({ type: 'arena', fromScenario: true });
            }}
            className="rpg-bevel-cta rpg-chromatic-fringe relative overflow-hidden w-full h-12 bg-gradient-to-r from-[#5B21B6] via-[#8B5CF6] to-[#4338CA] text-sm font-black tracking-[0.18em] text-[#F8FAFC] uppercase cursor-pointer active:scale-[0.98] transition-transform"
          >
            COMMENCE DUEL
          </button>
        </div>
      </SystemWindow>
    );
  }

  if (activeWindow.type === 'arena') {
    return (
      <SystemWindow title="[ ARENA MATCHUP ]" theme="danger" onClose={onClose}>
        <div
          className="rpg-liquid-glass relative py-2.5 px-4 flex flex-col items-center text-center overflow-hidden border border-[#EF4444]/40"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(239, 68, 68, 0.24), rgba(139, 92, 246, 0.12) 55%, rgba(7, 10, 20, 0.94) 95%)',
          }}
        >
          <span className="font-mono text-[10px] font-black tracking-[0.22em] text-[#FCA5A5]">
            OPPONENT · E-RANK UPSET (+50% BONUS)
          </span>
          <VexBossCrestSvg className="w-24 h-24 my-1" />
          <h2 className="rpg-engraved-title text-[26px] leading-none font-black tracking-wide text-[#F8FAFC]">
            @Vex
          </h2>
          <div className="rpg-energy-divider w-28 my-1.5" aria-hidden="true" />
          <div className="flex items-center gap-2.5 font-mono text-[11px] font-black">
            <span className="text-[#F59E0B]">B-RANK</span>
            <span className="text-slate-500">·</span>
            <span className="text-[#EF4444]">AGGRO</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-mono text-[10px] font-black tracking-[0.2em] text-[#CBD5E1] text-center uppercase">
            SELECT STANCE
          </span>
          <div className="grid grid-cols-3 gap-2">
            {STANCES.map(({ id, bonus, Icon, activeStyle }) => {
              const selected = draftStance === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setDraftStance(id)}
                  className={`rpg-chamfer-sm rpg-liquid-glass relative overflow-hidden py-2 px-1.5 border flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                    selected
                      ? activeStyle
                      : 'border-slate-700/75 text-[#CBD5E1] hover:border-slate-400'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                  <span className="font-mono text-[9.5px] font-black tracking-wider uppercase">
                    {id}
                  </span>
                  <span className="font-mono text-[8px] text-[#94A3B8]">{bonus}</span>
                </button>
              );
            })}
          </div>
        </div>

        {player.lastDuelResult && (
          <p className="font-mono text-[10.5px] font-bold text-center text-[#FDE68A]">
            {player.lastDuelResult}
          </p>
        )}

        <button
          type="button"
          onClick={() => {
            setPlayer((prev) => lockArenaStance(prev, draftStance));
            onOpenWindow({ type: 'coliseum', fromScenario: activeWindow.fromScenario });
          }}
          className="rpg-bevel-cta rpg-chromatic-fringe relative overflow-hidden w-full h-12 bg-gradient-to-r from-[#991B1B] via-[#EF4444] to-[#7F1D1D] text-sm font-black tracking-[0.2em] text-[#F8FAFC] uppercase cursor-pointer active:scale-[0.98] transition-transform"
        >
          LOCK STANCE
        </button>
      </SystemWindow>
    );
  }

  if (activeWindow.type === 'deck') {
    const heroCard = player.deck[0];
    const nextHeroCard = player.deck[1];
    const secondaryCards = player.deck.slice(1);
    const isTearingHero = Boolean(heroCard && tearingCardId === heroCard.id && nextHeroCard);

    return (
      <SystemWindow title="[ SHADOW ARSENAL ]" theme="scenario" onClose={onClose}>
        {heroCard && (
          <div className="flex flex-col items-center">
            <span className="font-mono text-[10px] font-black tracking-[0.2em] text-[#CBD5E1] mb-1.5 uppercase">
              {heroCard.rarity === 'SHADOW' ? 'EXTRACTED SHADOW' : 'PRIMARY VESSEL'}
            </span>
            {isTearingHero && nextHeroCard ? (
              <TornPaperRip
                direction="left-to-right"
                tone="cream"
                roughness={72}
                durationMs={820}
                onComplete={() => {
                  const res = sacrificeDeckCard(player, heroCard.id);
                  setTearingCardId(null);
                  if (res.sacrificed) {
                    setPlayer((prev) => sacrificeDeckCard(prev, heroCard.id).nextState);
                    onNotice(`Sacrificed ${res.sacrificed.name} · +${res.coresGained} Cores`);
                  }
                }}
                fromSlot={
                  <RpgCard
                    name={heroCard.name}
                    rarity={heroCard.rarity}
                    atk={heroCard.atk}
                    def={heroCard.def}
                    special={heroCard.special}
                    penaltyTag={heroCard.penaltyTag}
                    foil={player.equippedFoil}
                    size="hero"
                  />
                }
                toSlot={
                  <RpgCard
                    name={nextHeroCard.name}
                    rarity={nextHeroCard.rarity}
                    atk={nextHeroCard.atk}
                    def={nextHeroCard.def}
                    special={nextHeroCard.special}
                    penaltyTag={nextHeroCard.penaltyTag}
                    foil={player.equippedFoil}
                    size="hero"
                  />
                }
              />
            ) : (
              <RpgCard
                name={heroCard.name}
                rarity={heroCard.rarity}
                atk={heroCard.atk}
                def={heroCard.def}
                special={heroCard.special}
                penaltyTag={heroCard.penaltyTag}
                foil={player.equippedFoil}
                size="hero"
              />
            )}
            {secondaryCards.length > 0 && (
              <button
                type="button"
                disabled={Boolean(tearingCardId)}
                onClick={() => setTearingCardId(heroCard.id)}
                className="mt-2 rpg-chamfer-sm px-3 py-1 bg-gradient-to-b from-[#450A0A] to-[#1A0407] border border-[#EF4444]/85 font-mono text-[9.5px] font-black tracking-wider text-[#FECACA] uppercase cursor-pointer disabled:opacity-50"
              >
                {isTearingHero
                  ? 'TEARING VESSEL...'
                  : `SACRIFICE (+${heroCard.rarity === 'SHADOW' ? 35 : 25} CORES)`}
              </button>
            )}
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          {secondaryCards.map((card) => (
            <div
              key={card.id}
              className={`rpg-liquid-glass relative overflow-hidden px-3 py-2 border flex items-center justify-between ${
                card.equipped ? 'border-[#8B5CF6]/65' : 'border-slate-700/65'
              }`}
            >
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-[#F8FAFC] truncate">{card.name}</p>
                <p className="font-mono text-[9.5px] text-[#CBD5E1]">
                  {card.rarity} · ATK {card.atk} / DEF {card.def} · {card.special}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPlayer((prev) => toggleDeckCard(prev, card.id))}
                className={`rpg-chamfer-sm px-2.5 py-1 font-mono text-[10px] font-black cursor-pointer ${
                  card.equipped
                    ? 'bg-[#8B5CF6]/35 border border-[#C4B5FD]/80 text-[#F8FAFC]'
                    : 'bg-slate-900 border border-slate-700 text-[#CBD5E1]'
                }`}
              >
                {card.equipped ? 'EQUIPPED' : 'EQUIP'}
              </button>
            </div>
          ))}

          {/* Holo Foil Cosmetics — Standard Glare unlocked; Premium Foils Store-Locked */}
          <div className="pt-1 flex flex-col gap-1.5">
            <div className="flex items-center justify-between px-0.5">
              <span className="font-mono text-[9.5px] font-black tracking-[0.18em] text-[#FDE68A] uppercase">
                CARD HOLO FOILS
              </span>
              <span className="font-mono text-[8.5px] font-bold text-[#94A3B8]">
                PREMIUM STORE UNLOCK
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {CARD_FOIL_CATALOG.map((foilOpt) => {
                const isUnlocked = (player.unlockedFoils ?? ['none']).includes(foilOpt.id);
                const isEquipped = (player.equippedFoil ?? 'none') === foilOpt.id;
                const canAfford = player.cores >= foilOpt.cost;
                return (
                  <div key={foilOpt.id} className="relative">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 translate-x-[2px] translate-y-[2.5px] bg-[#020206]/90 rpg-chamfer-sm"
                    />
                    <button
                      type="button"
                      aria-pressed={isEquipped}
                      onClick={() => {
                        const outcome = unlockOrEquipFoil(player, foilOpt.id as CardFoilId);
                        if (outcome.error) {
                          onNotice(outcome.error);
                          return;
                        }
                        setPlayer((prev) => unlockOrEquipFoil(prev, foilOpt.id as CardFoilId).nextState);
                        onNotice(
                          outcome.unlockedNow
                            ? `Unlocked & Equipped ${foilOpt.label}! (-${foilOpt.cost} Cores)`
                            : `Equipped ${foilOpt.label}`,
                        );
                      }}
                      className={`rpg-chamfer-sm relative w-full px-2.5 py-2 border flex items-center justify-between gap-1.5 text-left transition-colors cursor-pointer ${
                        isEquipped
                          ? 'bg-[#8B5CF6]/30 border-t-[#E6F5FF]/80 border-l-[#C4B5FD] border-r-[#5B21B6] border-b-[#3B0764] text-[#F8FAFC]'
                          : isUnlocked
                            ? 'bg-[#0C1020] border-t-[#E6F5FF]/55 border-l-[#06B6D4]/55 border-r-[#082F49] border-b-[#030914] text-[#E2E8F0]'
                            : canAfford
                              ? 'bg-[#140B1A] border-t-[#FEF3C7]/65 border-l-[#F59E0B]/65 border-r-[#78350F] border-b-[#451A03] text-[#FEF3C7]'
                              : 'bg-[#070811] border-slate-800 text-[#94A3B8]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-[9.5px] font-black truncate">{foilOpt.label}</p>
                        <p className="font-mono text-[7.5px] font-bold opacity-85 truncate">
                          {isEquipped
                            ? 'EQUIPPED'
                            : isUnlocked
                              ? 'UNLOCKED · EQUIP'
                              : `UNLOCK IN STORE (${foilOpt.cost} CORES)`}
                        </p>
                      </div>
                      {!isUnlocked && <LockedRunePadlockIcon className="w-4 h-4 shrink-0 text-[#F59E0B]" />}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Locked Skill Slot Orbs */}
          <div className="grid grid-cols-2 gap-1.5 pt-0.5">
            {[
              { name: 'Shadow Domain', rank: 'LOCKED · C-RANK' },
              { name: "Monarch's Aura", rank: 'LOCKED · B-RANK' },
            ].map((slot) => (
              <div
                key={slot.name}
                className="px-2.5 py-2 bg-black/55 border border-slate-800 flex items-center justify-between gap-1.5 text-[#64748B]"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[9.5px] font-bold text-[#94A3B8] truncate">{slot.name}</p>
                  <p className="font-mono text-[8px] font-bold text-[#64748B]">{slot.rank}</p>
                </div>
                <LockedRunePadlockIcon className="w-4 h-4 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </SystemWindow>
    );
  }

  if (activeWindow.type === 'status') {
    const activeShadow = player.deck.find((c) => c.equipped && c.rarity === 'SHADOW');
    return (
      <SystemWindow title="[ STATUS WINDOW ]" theme="system" onClose={onClose}>
        <div className="py-1 flex flex-col items-center text-center gap-1.5">
          <HeroRankCrestSvg rank={player.rank} className="w-28 h-30" />
          <h2 className="rpg-engraved-title text-xl font-black tracking-wide text-[#F8FAFC]">
            {player.username}
          </h2>
          <p className="font-mono text-[11px] font-extrabold tracking-[0.18em] text-[#CBD5E1] uppercase">
            {player.rank}-RANK MORTAL · LEVEL {player.level}
          </p>
        </div>

        <div className="grid grid-cols-10 gap-1" aria-label="Experience progress">
          {Array.from({ length: 10 }, (_, idx) => (
            <div
              key={idx}
              className={`h-2 -skew-x-[18deg] border ${
                idx < Math.max(1, Math.round((player.xp / player.xpMax) * 10))
                  ? 'bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] border-[#67E8F9]/65'
                  : 'bg-[#090B14] border-slate-800'
              }`}
            />
          ))}
        </div>

        <div className="rpg-energy-divider" aria-hidden="true" />

        <div className="py-1.5 flex items-center justify-around font-mono">
          <div className="text-center">
            <span className="text-[10px] font-bold tracking-widest text-[#CBD5E1]">ATK</span>
            <p className="text-2xl font-black text-[#EF4444] tabular-nums">{player.atk}</p>
          </div>
          <span className="h-8 w-px bg-gradient-to-b from-transparent via-[#06B6D4]/45 to-transparent" aria-hidden="true" />
          <div className="text-center">
            <span className="text-[10px] font-bold tracking-widest text-[#CBD5E1]">DEF</span>
            <p className="text-2xl font-black text-[#06B6D4] tabular-nums">{player.def}</p>
          </div>
          <span className="h-8 w-px bg-gradient-to-b from-transparent via-[#8B5CF6]/45 to-transparent" aria-hidden="true" />
          <div className="text-center">
            <span className="text-[10px] font-bold tracking-widest text-[#CBD5E1]">INSIGHT</span>
            <p className="text-2xl font-black text-[#A78BFA] tabular-nums">
              {player.insight}/{player.maxInsight}
            </p>
          </div>
        </div>

        <div className="rpg-energy-divider" aria-hidden="true" />

        <div className="flex items-center justify-between font-mono text-xs pt-0.5">
          <span className="text-[#CBD5E1]">EXTRACTED SHADOW</span>
          <span className="font-black text-[#DDD6FE]">
            {activeShadow ? activeShadow.name : 'None'}
          </span>
        </div>
      </SystemWindow>
    );
  }

  if (activeWindow.type === 'packs') {
    return (
      <SystemWindow title="[ SUMMON PROTOCOL ]" theme="ascended" onClose={onClose}>
        <div className="py-2 flex flex-col items-center text-center gap-2">
          <SummonPackEmblem className="w-20 h-20" />
          <h2 className="rpg-engraved-title text-xl font-black tracking-wide text-[#F8FAFC]">
            OBSIDIAN RUNE PACK
          </h2>
          <div className="rpg-energy-divider w-36" aria-hidden="true" />
          <p className="font-mono text-xs text-[#CBD5E1]">
            Unseal shadow shards &amp; restore +1 Insight.
          </p>
        </div>
        <div className="rpg-liquid-glass flex items-center justify-between px-3 py-2 border border-[#F59E0B]/35 font-mono text-xs">
          <span className="text-[#CBD5E1]">TRIBUTE</span>
          <span className="flex items-center gap-1 font-black text-[#F59E0B]">
            <CoreShardIcon className="w-4 h-4" /> 40 CORES
          </span>
        </div>
        <button
          type="button"
          disabled={player.cores < 40}
          onClick={() => {
            setPlayer((prev) => openQuickPack(prev, 40));
            onClose();
            onNotice('Summon complete! -40 Cores · +1 Insight');
          }}
          className="rpg-bevel-cta rpg-chromatic-fringe h-12 bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#B45309] text-[#05060C] text-xs font-black tracking-[0.18em] uppercase disabled:opacity-40 cursor-pointer"
        >
          UNSEAL PACK (40 CORES)
        </button>

        <button
          type="button"
          onClick={() => onOpenWindow({ type: 'deck' })}
          className="rpg-chamfer-sm h-10 px-3 bg-[#0C1020] border border-[#F59E0B]/45 flex items-center justify-between font-mono text-[10px] font-black text-[#FDE68A] cursor-pointer"
        >
          <span className="flex items-center gap-1.5">
            <LockedRunePadlockIcon className="w-3.5 h-3.5 text-[#F59E0B]" />
            PREMIUM STORE UNLOCK: HOLO FOILS
          </span>
          <span className="text-[#CBD5E1]">
            {(player.unlockedFoils ?? ['none']).length}/{CARD_FOIL_CATALOG.length}
          </span>
        </button>
      </SystemWindow>
    );
  }

  if (activeWindow.type === 'skills' || activeWindow.type === 'quests') {
    const isSkills = activeWindow.type === 'skills';
    return (
      <SystemWindow
        title={isSkills ? '[ PASSIVE SKILLS ]' : '[ SYSTEM QUESTS ]'}
        theme={isSkills ? 'scenario' : 'system'}
        onClose={onClose}
      >
        <div className="py-2 flex flex-col items-center text-center gap-2.5">
          {isSkills ? (
            <SkillsConstellationEmblem className="w-20 h-20" />
          ) : (
            <QuestsBurningScrollEmblem className="w-20 h-20" />
          )}
          <h2 className="rpg-engraved-title text-lg font-black tracking-wide text-[#F8FAFC] uppercase">
            {isSkills ? 'Shadow Affinity · Lv.1' : 'Daily Trial: Crimson Gate'}
          </h2>
          <div className="rpg-energy-divider w-36" aria-hidden="true" />
          <p className="font-mono text-xs text-[#CBD5E1]">
            {isSkills
              ? 'Passive: +10% Core yield on Coliseum upsets & Gate clears.'
              : `Clear Day ${player.scenarioDay}/${player.scenarioTotalDays} inside ${player.scenarioTitle}.`}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rpg-bevel-cta rpg-chromatic-fringe h-11 bg-gradient-to-r from-[#6D28D9] to-[#8B5CF6] font-mono text-xs font-black tracking-[0.18em] text-[#F8FAFC] cursor-pointer"
        >
          ACKNOWLEDGE
        </button>
      </SystemWindow>
    );
  }

  if (activeWindow.type === 'alert') {
    return (
      <SystemWindow title="[ SYSTEM NOTIFICATION ]" theme="ascended" onClose={onClose}>
        <p className="font-mono text-xs font-bold text-[#FDE68A]">
          [ WATCHER ALERT ] {player.watchers} Ascended constellations are observing your {player.rank}-Rank progression.
        </p>
        <div className="rpg-energy-divider" aria-hidden="true" />
        <p className="font-mono text-xs text-[#CBD5E1]">
          [ DAILY QUEST ] Complete 1 Ranked Arena Matchup or Gate trial before midnight.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="rpg-bevel-cta rpg-chromatic-fringe h-11 bg-gradient-to-r from-[#D97706] to-[#F59E0B] text-[#05060C] font-mono text-xs font-black tracking-widest uppercase cursor-pointer"
        >
          DISMISS ALERT
        </button>
      </SystemWindow>
    );
  }

  return (
    <SystemWindow title="[ SYSTEM DISPLAY ]" theme="system" onClose={onClose}>
      <div className="flex items-center justify-between py-1">
        <span className="text-sm font-semibold text-[#F8FAFC]">CRT Scanline Overlay</span>
        <button
          type="button"
          onClick={() =>
            setPlayer((prev) => ({ ...prev, scanlinesEnabled: !prev.scanlinesEnabled }))
          }
          className="font-mono px-3 py-1.5 border border-[#06B6D4]/60 text-xs font-black text-[#67E8F9] cursor-pointer"
        >
          {player.scanlinesEnabled ? 'ON' : 'OFF'}
        </button>
      </div>
      <div className="flex items-center justify-between py-1">
        <span className="text-sm font-semibold text-[#F8FAFC]">Ambient Ember Sparks</span>
        <button
          type="button"
          onClick={() =>
            setPlayer((prev) => ({ ...prev, particlesEnabled: !prev.particlesEnabled }))
          }
          className="font-mono px-3 py-1.5 border border-[#06B6D4]/60 text-xs font-black text-[#67E8F9] cursor-pointer"
        >
          {player.particlesEnabled ? 'ON' : 'OFF'}
        </button>
      </div>
    </SystemWindow>
  );
};
