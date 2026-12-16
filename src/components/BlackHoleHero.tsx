import React from 'react';
import {
  BLACK_HOLE_VORTEX_STREAMS,
  SYSTEM_PARTICLES,
  type PlayerState,
} from '../gameState';

interface BlackHoleHeroProps {
  player: PlayerState;
  onEnterScenario: () => void;
}

export const BlackHoleHero: React.FC<BlackHoleHeroProps> = ({ player, onEnterScenario }) => {
  return (
    <section
      aria-label="Active Scenario"
      className="rpg-contain relative flex-1 min-h-0 flex flex-col items-center justify-between py-0.5 overflow-hidden"
    >
      {/* FLOATING UNBOXED HEADER TEXT OVER UPPER RIM */}
      <div className="relative z-20 flex flex-col items-center text-center gap-1 pt-0.5">
        <h1 className="rpg-engraved-title text-[20px] leading-none font-black tracking-[0.12em] text-[#F8FAFC] uppercase">
          {player.scenarioTitle}
        </h1>

        <div
          className={`rpg-chamfer-sm relative overflow-hidden inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#0A0716]/90 border-b border-[#8B5CF6]/70 ${
            player.scanlinesEnabled ? 'rpg-scanlines' : ''
          }`}
        >
          <span className="font-mono text-[9px] font-bold tracking-wider text-[#94A3B8]">
            HIDDEN RULE:
          </span>
          <span className="font-mono text-[9.5px] font-black text-[#E9D5FF]">
            {player.hiddenRuleRevealed ? player.hiddenRuleText : '???'}
          </span>
        </div>

        <p className="font-mono text-[9px] font-bold tracking-[0.13em] text-[#CBD5E1] uppercase tabular-nums">
          <span className="text-[#67E8F9]">
            DAY {player.scenarioDay} / {player.scenarioTotalDays}
          </span>
          <span className="mx-1.5 text-slate-400">•</span>
          <span className="text-[#C4B5FD]">{player.watchers} ASCENDED WATCHERS</span>
        </p>
      </div>

      {/* THE BLACK HOLE VORTEX (2 slow CSS-rotated SVG rings + 14 static spiral paths + 6 slow embers) */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center">
        <div
          className="relative w-[280px] h-[250px] flex items-center justify-center"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(139,92,246,0.28) 26%, rgba(6,182,212,0.16) 50%, rgba(239,68,68,0.08) 64%, transparent 76%)',
          }}
        >
          {/* Ring 1: 14 Curved Bezier Spiral Paths slowly rotating via transform only */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 440"
            fill="none"
            className="pointer-events-none absolute w-[320px] h-[300px] animate-sigil-spin"
          >
            {BLACK_HOLE_VORTEX_STREAMS.map((stream) => (
              <path
                key={stream.id}
                d={stream.d}
                stroke={
                  stream.palette === 'cyan'
                    ? '#06B6D4'
                    : stream.palette === 'crimson'
                      ? '#EF4444'
                      : '#8B5CF6'
                }
                strokeOpacity={stream.opacity}
                strokeWidth={stream.strokeWidth}
                strokeLinecap="round"
              />
            ))}
          </svg>

          {/* Ring 2: Counter-rotating stylized elliptical runic ring (pseudo-2.5D without CSS perspective) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 240 240"
            fill="none"
            className="pointer-events-none absolute w-[238px] h-[238px] animate-sigil-spin-reverse opacity-75"
          >
            <ellipse
              cx="120"
              cy="120"
              rx="112"
              ry="74"
              stroke="#8B5CF6"
              strokeOpacity="0.65"
              strokeWidth="1.4"
              strokeDasharray="18 8 4 8"
            />
            <ellipse
              cx="120"
              cy="120"
              rx="92"
              ry="58"
              stroke="#06B6D4"
              strokeOpacity="0.58"
              strokeWidth="1.1"
              strokeDasharray="24 10"
            />
          </svg>

          {/* 6 Slow Drifting Embers (transform + opacity only) */}
          {player.particlesEnabled && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {SYSTEM_PARTICLES.map((p) => {
                const rad = (p.angleDeg * Math.PI) / 180;
                const sx = Math.round(Math.cos(rad) * p.radiusPx);
                const sy = Math.round(Math.sin(rad) * (p.radiusPx * 0.88));
                const bg =
                  p.tint === 'cyan'
                    ? '#67E8F9'
                    : p.tint === 'amber'
                      ? '#FDE68A'
                      : '#C4B5FD';
                return (
                  <span
                    key={p.id}
                    className="animate-gravity-suction absolute rounded-full"
                    style={
                      {
                        width: `${p.sizePx + 1.5}px`,
                        height: `${p.sizePx + 1.5}px`,
                        backgroundColor: bg,
                        '--sx': `${sx}px`,
                        '--sy': `${sy}px`,
                        '--suck-dur': `${p.durationSec}s`,
                        '--suck-delay': `${p.delaySec}s`,
                      } as React.CSSProperties
                    }
                  />
                );
              })}
            </div>
          )}

          {/* Event Horizon Accretion Ring + Pitch-Black Core */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-[3] w-[158px] h-[174px] flex items-center justify-center"
          >
            <svg viewBox="0 0 180 200" fill="none" className="absolute inset-0 w-full h-full">
              <ellipse cx="90" cy="100" rx="66" ry="75" stroke="#8B5CF6" strokeOpacity="0.7" strokeWidth="1.6" />
              <ellipse cx="90" cy="100" rx="60" ry="69" stroke="#06B6D4" strokeOpacity="0.95" strokeWidth="1.3" />
              <path d="M38 62C48 39 70 28 94 28" stroke="#FFFFFF" strokeOpacity="0.95" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="44" cy="48" r="1.8" fill="#FFFFFF" />
              <circle cx="136" cy="52" r="1.6" fill="#67E8F9" />
            </svg>

            {/* Pitch-black Event Horizon Core */}
            <div
              className="relative w-[108px] h-[124px] rounded-[50%] flex items-center justify-center border border-[#E0F2FE]/80"
              style={{
                background: 'radial-gradient(circle, #000000 0%, #000000 66%, #0D1020 96%)',
              }}
            >
              <div className="w-[82px] h-[94px] rounded-[50%] bg-[#000000]" />
            </div>

            {/* 7 Lock Embers */}
            <div
              aria-label={`Scenario progress ${player.scenarioDay} of ${player.scenarioTotalDays} days`}
              className="absolute inset-0"
            >
              {Array.from({ length: player.scenarioTotalDays }, (_, idx) => {
                const isLit = idx < player.scenarioDay;
                const deg = -144 + idx * 48;
                const rad = (deg * Math.PI) / 180;
                const left = 50 + (Math.cos(rad) * 59) / 1.66;
                const top = 50 + (Math.sin(rad) * 68) / 1.84;
                return (
                  <span
                    key={idx}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rotate-45 ${
                      isLit
                        ? 'w-2.5 h-2.5 bg-gradient-to-br from-[#FDE68A] via-[#F59E0B] to-[#8B5CF6] border border-[#FEF3C7]'
                        : 'w-2 h-2 bg-[#0F172A] border border-slate-700/90 opacity-75'
                    }`}
                    style={{ left: `${left.toFixed(1)}%`, top: `${top.toFixed(1)}%` }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* UNIQUE ENTER SCENARIO KEYSTONE SLAB */}
      <div className="relative z-20 -mt-1 w-[248px] flex flex-col items-center">
        <button
          type="button"
          onClick={onEnterScenario}
          className="rpg-keystone-slab rpg-chromatic-fringe relative overflow-hidden w-full h-[46px] flex flex-col items-center justify-center cursor-pointer active:scale-[0.98] transition-transform border-t border-[#D2F0FF]/70"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-3 h-4"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.18), rgba(103,232,249,0.04) 65%, transparent)',
            }}
          />
          <span className="rpg-engraved-title relative z-10 text-[13px] font-black tracking-[0.2em] text-[#F8FAFC] uppercase">
            ENTER SCENARIO
          </span>
          <span
            aria-hidden="true"
            className="relative z-10 mt-1 w-28 h-[2px] bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent"
          />
        </button>
      </div>
    </section>
  );
};
