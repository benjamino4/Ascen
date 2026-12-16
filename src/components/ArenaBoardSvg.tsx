import React from 'react';
import type { CardSpecial } from '../gameState';
import { ShieldBarrierFxSvg } from '../icons';

interface ArenaBoardProps {
  turn: number;
  maxTurns: number;
  combatTicker: string;
  escalationActive: boolean;
  playerAwakened: boolean;
  opponentAwakened: boolean;
  shattering: boolean;
  shockwaveActive: boolean;
  slamActive: boolean;
  children?: React.ReactNode;
}

export const ArenaBoard25D: React.FC<ArenaBoardProps> = ({
  turn,
  maxTurns,
  combatTicker,
  escalationActive,
  playerAwakened,
  opponentAwakened,
  shattering,
  shockwaveActive,
  slamActive,
  children,
}) => {
  const veinOppColor = opponentAwakened || escalationActive ? '#EF4444' : '#F59E0B';
  const veinPlayerColor = playerAwakened ? '#EF4444' : '#06B6D4';
  const veinOpacity = escalationActive || opponentAwakened || playerAwakened ? 0.94 : 0.62;

  return (
    <div
      data-testid="arena-playmat"
      className={`rpg-contain relative w-full h-full flex flex-col items-center justify-center overflow-hidden ${
        shattering ? 'animate-arena-shatter' : ''
      }`}
      style={{
        backgroundImage: [
          'radial-gradient(circle at 50% 50%, transparent 52%, rgba(2, 3, 8, 0.94) 100%)',
          'linear-gradient(135deg, rgba(210, 240, 255, 0.08) 0%, transparent 44%)',
          'radial-gradient(ellipse 90% 42% at 50% 18%, rgba(185, 102, 30, 0.32), transparent 72%)',
          'radial-gradient(ellipse 84% 40% at 50% 50%, rgba(124, 45, 168, 0.34), transparent 74%)',
          'radial-gradient(ellipse 90% 42% at 50% 82%, rgba(14, 148, 185, 0.28), transparent 72%)',
          'linear-gradient(180deg, #100907 0%, #090714 50%, #040914 100%)',
        ].join(', '),
      }}
    >
      {/* Full-Bleed Physical Carved Obsidian Table Lip + Sunken Playmat SVG (ZERO dashed lines, ZERO blur filters) */}
      <svg
        viewBox="0 0 390 460"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          {/* Subtle Dragon-Scale / Woven Micro-Texture Pattern */}
          <pattern id="dragonScaleWeave" width="18" height="16" patternUnits="userSpaceOnUse">
            <path
              d="M0 8Q4.5 2 9 8Q13.5 14 18 8M0 16Q4.5 10 9 16Q13.5 22 18 16M0 0Q4.5 -6 9 0Q13.5 6 18 0"
              stroke="#E6F5FF"
              strokeOpacity="0.045"
              strokeWidth="0.8"
            />
          </pattern>

          <linearGradient id="tableOuterLip" x1="0" y1="0" x2="390" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#384366" />
            <stop offset="35%" stopColor="#1B2138" />
            <stop offset="75%" stopColor="#0D101D" />
            <stop offset="100%" stopColor="#04050A" />
          </linearGradient>

          <linearGradient id="sunkenMatSurface" x1="16" y1="18" x2="374" y2="442" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#261611" />
            <stop offset="48%" stopColor="#110B20" />
            <stop offset="100%" stopColor="#060D1A" />
          </linearGradient>

          <linearGradient id="verticalClashSeam" x1="195" y1="42" x2="195" y2="418" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.12" />
            <stop offset="28%" stopColor="#F59E0B" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#FEF3C7" stopOpacity="0.98" />
            <stop offset="72%" stopColor="#06B6D4" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.12" />
          </linearGradient>

          <linearGradient id="horizontalClashBand" x1="22" y1="230" x2="368" y2="230" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4C1D95" stopOpacity="0.08" />
            <stop offset="28%" stopColor="#A855F7" stopOpacity="0.86" />
            <stop offset="50%" stopColor="#FDE68A" stopOpacity="0.96" />
            <stop offset="72%" stopColor="#A855F7" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#4C1D95" stopOpacity="0.08" />
          </linearGradient>

          <linearGradient id="medallionBody" x1="138" y1="194" x2="252" y2="266" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#473A6E" />
            <stop offset="50%" stopColor="#1A1332" />
            <stop offset="100%" stopColor="#070410" />
          </linearGradient>

          <radialGradient id="medallionCore" cx="40%" cy="36%" r="60%">
            <stop offset="0%" stopColor={escalationActive ? '#FFFBEB' : '#F5F3FF'} />
            <stop offset="45%" stopColor={escalationActive ? '#EF4444' : '#8B5CF6'} />
            <stop offset="100%" stopColor="#190B30" />
          </radialGradient>

          <linearGradient id="matTopLeftShaft" x1="14" y1="14" x2="250" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E6F5FF" stopOpacity="0.12" />
            <stop offset="52%" stopColor="#FFFFFF" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 1. OUTER HEAVY OBSIDIAN / IRON TABLE LIP (12-14px thick around all 4 sides) */}
        <rect x="0" y="0" width="390" height="460" fill="url(#tableOuterLip)" />

        {/* Outer Table Lip Raking Specular (Top & Left) + Deep Shadow Bevel (Bottom & Right) */}
        <polygon
          points="0,0 390,0 378,12 12,12"
          fill={escalationActive ? '#FDE68A' : '#E6F5FF'}
          fillOpacity="0.72"
        />
        <polygon
          points="0,0 12,12 12,448 0,460"
          fill={escalationActive ? '#F59E0B' : '#BAE6FD'}
          fillOpacity="0.48"
        />
        <polygon points="390,0 390,460 378,448 378,12" fill="#030408" fillOpacity="0.96" />
        <polygon points="0,460 390,460 378,448 12,448" fill="#020307" fillOpacity="0.98" />

        {/* Subtle Brushed Iron Grain Striations on Left/Right Lips */}
        <path
          d="M4 64V136M7 180V268M4 316V398M384 72V150M382 210V294M385 330V410"
          stroke="#94A3B8"
          strokeOpacity="0.22"
          strokeWidth="1"
        />

        {/* 2. SUNKEN PLAYMAT RECESS (~8px inset drop with deep dark AO walls inside) */}
        <rect x="12" y="12" width="366" height="436" fill="url(#sunkenMatSurface)" />
        <rect x="12" y="12" width="366" height="436" fill="url(#dragonScaleWeave)" />

        {/* Deep 8px Ambient Occlusion Drop Wall Around Inside Edge of Sunken Recess */}
        <polygon points="12,12 378,12 370,22 20,22" fill="#010204" fillOpacity="0.96" />
        <polygon points="12,12 20,22 20,440 12,448" fill="#010205" fillOpacity="0.9" />
        {/* Far-side subtle rim catch inside sunken well (Bottom & Right) */}
        <polygon points="378,12 378,448 370,440 370,22" fill="#3B1D5E" fillOpacity="0.34" />
        <polygon points="12,448 378,448 370,440 20,440" fill="#5C1924" fillOpacity="0.32" />

        {/* Ambient Zone Washes on Sunken Mat */}
        <ellipse cx="195" cy="112" rx="154" ry="82" fill="#B45309" fillOpacity="0.24" />
        <ellipse cx="195" cy="230" rx="164" ry="58" fill="#7C3AED" fillOpacity="0.26" />
        <ellipse cx="195" cy="348" rx="154" ry="82" fill="#0284C7" fillOpacity="0.22" />

        {/* 3. CRACKED OBSIDIAN / BASALT STONE TILES (Top-left light lip + Dark fissure grooves) */}
        {[
          { pts: '22,22 132,22 126,124 22,128', fill: '#221411', hl: '22,22 132,22 129,25 22,25' },
          { pts: '136,22 254,22 258,122 130,124', fill: '#1B1115', hl: '136,22 254,22 250,25 136,25' },
          { pts: '258,22 368,22 368,128 262,122', fill: '#1D1212', hl: '258,22 368,22 365,25 258,25' },
          { pts: '22,132 122,128 118,224 22,224', fill: '#171026', hl: '22,132 122,128 119,131 22,135' },
          { pts: '268,128 368,132 368,224 272,224', fill: '#130D21', hl: '268,128 368,132 365,135 268,131' },
          { pts: '22,236 118,236 122,332 22,328', fill: '#0C1A2D', hl: '22,236 118,236 116,239 22,239' },
          { pts: '272,236 368,236 368,328 268,332', fill: '#0A1526', hl: '272,236 368,236 366,239 272,239' },
          { pts: '22,332 126,336 132,438 22,438', fill: '#0B1B30', hl: '22,332 126,336 124,339 22,335' },
          { pts: '130,336 260,336 254,438 136,438', fill: '#081424', hl: '130,336 260,336 258,339 130,339' },
          { pts: '264,336 368,332 368,438 258,438', fill: '#091627', hl: '264,336 368,332 366,335 264,339' },
        ].map((tile, idx) => (
          <g key={idx}>
            <polygon points={tile.pts} fill={tile.fill} fillOpacity="0.62" stroke="#020307" strokeWidth="1.4" />
            <polygon points={tile.hl} fill="#E6F5FF" fillOpacity="0.14" />
          </g>
        ))}

        {/* Carved Arcane Zone Borders Around Upper (Amber) & Lower (Cyan) Play Zones */}
        <polygon
          points="34,36 356,36 356,210 34,210"
          stroke="#F59E0B"
          strokeOpacity="0.26"
          strokeWidth="1.4"
        />
        <polygon
          points="34,250 356,250 356,424 34,424"
          stroke="#06B6D4"
          strokeOpacity="0.26"
          strokeWidth="1.4"
        />

        {/* 4. SOLID MAGMA / ARCANE VEINS DEEP INSIDE STONE FISSURES (Dark AO groove + bright core) */}
        <polygon points="36,52 96,94 84,126 124,166 112,172 70,126 82,95 32,58" fill="#010204" />
        <polygon points="38,54 94,94 82,126 121,165 115,169 73,126 85,95 34,57" fill={veinOppColor} fillOpacity={veinOpacity} />
        <polygon points="354,52 294,94 306,126 266,166 278,172 320,126 308,95 358,58" fill="#010204" />
        <polygon points="352,54 296,94 308,126 269,165 275,169 317,126 305,95 356,57" fill={veinOppColor} fillOpacity={veinOpacity} />

        <polygon points="36,408 96,366 84,334 124,294 112,288 70,334 82,365 32,402" fill="#010204" />
        <polygon points="38,406 94,366 82,334 121,295 115,291 73,334 85,365 34,403" fill={veinPlayerColor} fillOpacity={veinOpacity} />
        <polygon points="354,408 294,366 306,334 266,294 278,288 320,334 308,365 358,402" fill="#010204" />
        <polygon points="352,406 296,366 308,334 269,295 275,291 317,334 305,365 356,403" fill={veinPlayerColor} fillOpacity={veinOpacity} />

        {/* 5. CENTRAL VERTICAL CLASH SEAM + HORIZONTAL ENERGY CHANNEL FROM INSIDE RECESS */}
        <rect x="191" y="38" width="8" height="384" fill="#020106" />
        <rect x="193" y="40" width="4" height="380" fill="url(#verticalClashSeam)" />

        <rect x="20" y="226" width="350" height="8" fill="#020106" />
        <rect x="22" y="228" width="346" height="4" fill="url(#horizontalClashBand)" />

        {/* Thick Inlaid Runic Bands Flanking the Center Medallion */}
        <polygon points="32,224 126,224 134,230 126,236 32,236 24,230" fill="#8B5CF6" fillOpacity="0.22" stroke="#C4B5FD" strokeOpacity="0.45" strokeWidth="1" />
        <polygon points="358,224 264,224 256,230 264,236 358,236 366,230" fill="#8B5CF6" fillOpacity="0.22" stroke="#C4B5FD" strokeOpacity="0.45" strokeWidth="1" />

        {/* 6. RAISED HEAVY STONE/GOLD HEX MEDALLION AT CENTER SEAM (Cast Shadow + Specular + Molten Core) */}
        <polygon points="154,198 248,198 268,236 248,274 154,274 134,236" fill="#010205" fillOpacity="0.94" />
        <polygon points="146,192 244,192 262,230 244,268 146,268 128,230" fill="url(#medallionBody)" />
        {/* Top-left bright specular bevel on medallion */}
        <polygon
          points="146,192 244,192 240,197 150,197 133,230 128,230"
          fill={escalationActive ? '#FEF3C7' : '#FDE68A'}
          fillOpacity="0.86"
        />
        {/* Bottom-right dark bevel */}
        <polygon
          points="262,230 244,268 146,268 150,263 240,263 257,230"
          fill="#030208"
          fillOpacity="0.96"
        />
        {/* Recessed Core Socket Inside Medallion */}
        <polygon
          points="160,202 230,202 244,230 230,258 160,258 146,230"
          fill="#04020B"
          stroke="#F59E0B"
          strokeOpacity="0.65"
          strokeWidth="1.4"
        />
        <polygon
          points="170,210 220,210 232,230 220,250 170,250 158,230"
          fill="url(#medallionCore)"
          fillOpacity={turn >= 3 ? 0.98 : 0.84}
        />
        <polygon points="148,196 196,196 164,262 142,262 133,230" fill="#FFFFFF" fillOpacity="0.09" />

        {/* 7. HEAVY FORGED METAL CORNER PLATES BOLTED ONTO MAT CORNERS WITH RIVETS */}
        {/* Top-Left Corner Plate */}
        <polygon points="14,14 64,14 52,24 28,24 24,52 14,64" fill="#010205" fillOpacity="0.88" />
        <polygon points="12,12 60,12 49,21 25,21 21,49 12,60" fill="#334155" />
        <polygon points="12,12 60,12 56,15 15,15 15,56 12,60" fill="#E6F5FF" fillOpacity="0.9" />
        <polygon points="24,24 38,24 24,38" fill="#F59E0B" fillOpacity="0.85" />
        <circle cx="19" cy="19" r="2" fill="#E2E8F0" />
        <circle cx="48" cy="17" r="1.6" fill="#CBD5E1" />
        <circle cx="17" cy="48" r="1.6" fill="#CBD5E1" />

        {/* Top-Right Corner Plate */}
        <polygon points="376,14 326,14 338,24 362,24 366,52 376,64" fill="#010205" fillOpacity="0.92" />
        <polygon points="378,12 330,12 341,21 365,21 369,49 378,60" fill="#1E293B" />
        <polygon points="378,12 330,12 334,15 375,15" fill="#94A3B8" fillOpacity="0.5" />
        <polygon points="366,24 352,24 366,38" fill="#D97706" fillOpacity="0.8" />
        <circle cx="371" cy="19" r="2" fill="#94A3B8" />
        <circle cx="342" cy="17" r="1.6" fill="#64748B" />
        <circle cx="373" cy="48" r="1.6" fill="#64748B" />

        {/* Bottom-Left Corner Plate */}
        <polygon points="14,446 64,446 52,436 28,436 24,408 14,396" fill="#010205" fillOpacity="0.92" />
        <polygon points="12,448 60,448 49,439 25,439 21,411 12,400" fill="#1E293B" />
        <polygon points="12,448 15,445 15,404 12,400" fill="#67E8F9" fillOpacity="0.6" />
        <polygon points="24,436 38,436 24,422" fill="#06B6D4" fillOpacity="0.85" />
        <circle cx="19" cy="441" r="2" fill="#A5F3FC" />
        <circle cx="48" cy="443" r="1.6" fill="#64748B" />
        <circle cx="17" cy="412" r="1.6" fill="#64748B" />

        {/* Bottom-Right Corner Plate */}
        <polygon points="376,446 326,446 338,436 362,436 366,408 376,396" fill="#010205" fillOpacity="0.95" />
        <polygon points="378,448 330,448 341,439 365,439 369,411 378,400" fill="#0F172A" />
        <polygon points="366,436 352,436 366,422" fill="#0891B2" fillOpacity="0.72" />
        <circle cx="371" cy="441" r="2" fill="#64748B" />
        <circle cx="342" cy="443" r="1.6" fill="#475569" />
        <circle cx="373" cy="412" r="1.6" fill="#475569" />

        {/* Top-Left Volumetric Raking Light Wash Across Mat */}
        <polygon points="12,12 248,12 96,290 12,290" fill="url(#matTopLeftShaft)" />
      </svg>

      {/* FLOATING ENGRAVING ON UPPER STONE LIP: TURN INDICATOR + 1-LINE COMBAT LOG */}
      <div className="relative z-20 shrink-0 w-full px-5 pt-[2px] flex items-center justify-center">
        <div className="relative max-w-[330px] w-full">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 translate-x-[1.5px] translate-y-[2px] bg-[#010205] rpg-chamfer-sm"
          />
          <div
            aria-live="polite"
            className="relative rpg-chamfer-sm px-2.5 py-[3px] bg-gradient-to-b from-[#1A1E33] via-[#0B0E1A] to-[#05060C] border-t border-l border-[#E6F5FF]/55 border-r border-b border-black/90 flex items-center justify-between gap-2"
          >
            <span className="shrink-0 font-mono text-[8px] font-black tracking-[0.14em] text-[#FDE68A] uppercase">
              TURN {turn}/{maxTurns}
            </span>
            <span className="h-2.5 w-px bg-[#8B5CF6]/45 shrink-0" aria-hidden="true" />
            <p className="font-mono text-[8px] font-bold text-[#E2E8F0] truncate flex-1">
              {combatTicker}
            </p>
          </div>
        </div>
      </div>

      {/* Turn 3 Escalation Embossed Iron & Crimson Plaque */}
      {escalationActive && (
        <div className="absolute top-[28px] right-4 z-25">
          <div aria-hidden="true" className="absolute inset-0 translate-x-[2px] translate-y-[2.5px] bg-[#010205] rpg-chamfer-sm" />
          <div className="relative px-2 py-[2px] bg-gradient-to-b from-[#5C1212] via-[#3A0909] to-[#140407] border-t border-l border-[#FEF3C7]/85 border-r border-b border-[#78350F] rpg-chamfer-sm">
            <p className="font-mono text-[7px] font-black tracking-wider text-[#FEF3C7] whitespace-nowrap">
              TURN 3 · +2 ATK
            </p>
          </div>
        </div>
      )}

      {/* Solid Card Slam Impact Star, Rune Projection Beam & Shaded Dust Shards */}
      {slamActive && (
        <>
          <div
            aria-hidden="true"
            className="animate-beam-strike pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 z-[14] w-10 h-40 flex items-end justify-center"
          >
            <svg viewBox="0 0 40 130" fill="none" className="w-full h-full">
              <polygon points="10,130 30,130 24,20 16,20" fill="#06B6D4" fillOpacity="0.72" />
              <polygon points="16,130 24,130 22,22 18,22" fill="#E6F5FF" fillOpacity="0.96" />
              <polygon points="20,4 32,26 20,19 8,26" fill="#FEF3C7" />
            </svg>
          </div>
          <div
            aria-hidden="true"
            className="animate-slam-dust pointer-events-none absolute bottom-[12%] z-[15] w-48 h-28 flex items-center justify-center"
          >
            <svg viewBox="0 0 160 96" fill="none" className="w-full h-full">
              <path
                d="M84 16C124 16 154 33 154 52C154 71 124 88 84 88C44 88 14 71 14 52C14 33 44 16 84 16Z"
                fill="#020307"
                fillOpacity="0.6"
              />
              <path
                d="M80 12C120 12 150 29 150 48C150 67 120 84 80 84C40 84 10 67 10 48C10 29 40 12 80 12ZM80 22C50 22 25 34 25 48C25 62 50 74 80 74C110 74 135 62 135 48C135 34 110 22 80 22Z"
                fill="#FEF3C7"
                fillOpacity="0.92"
              />
              <polygon points="80,26 87,42 104,40 90,48 98,64 80,54 62,64 70,48 56,40 73,42" fill="#FFFFFF" />
              <polygon points="8,46 28,36 24,54" fill="#FDE68A" />
              <polygon points="152,46 132,36 136,54" fill="#D97706" />
              <polygon points="34,14 50,24 36,30" fill="#E6F5FF" />
              <polygon points="126,14 110,24 124,30" fill="#F59E0B" />
            </svg>
          </div>
        </>
      )}

      {/* Thick Solid Clash Shockwave Ring */}
      {shockwaveActive && (
        <div
          aria-hidden="true"
          className="animate-shockwave pointer-events-none absolute z-[18] w-40 h-40 flex items-center justify-center"
        >
          <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
            <path
              d="M60 6A54 54 0 1 0 60 114A54 54 0 1 0 60 6ZM60 18A42 42 0 1 1 60 102A42 42 0 1 1 60 18Z"
              fill="#FDE68A"
              fillOpacity="0.82"
            />
          </svg>
        </div>
      )}

      {/* Slotted Card Trenches & Clash Overlays */}
      <div className="relative z-10 flex-1 min-h-0 w-full flex flex-col items-center justify-evenly py-2 px-3">
        {children}
      </div>
    </div>
  );
};

interface HpArcProps {
  hp: number;
  maxHp: number;
  side: 'opponent' | 'player';
  shield: number;
  awakened: boolean;
  hitFlash?: boolean;
}

export const HpArcGauge: React.FC<HpArcProps> = ({
  hp,
  maxHp,
  side,
  shield,
  awakened,
  hitFlash = false,
}) => {
  const pct = Math.max(0, Math.min(1, hp / maxHp));
  const isOpp = side === 'opponent';

  return (
    <div className={`relative flex flex-col items-end w-[144px] ${hitFlash ? 'animate-hit-flash' : ''}`}>
      <div
        className={`relative w-full h-3.5 rpg-chamfer-sm bg-[#05060C] border-2 overflow-hidden p-[2px] ${
          hitFlash
            ? 'border-[#FFFFFF]'
            : awakened
              ? 'border-[#EF4444]'
              : isOpp
                ? 'border-[#D97706]'
                : 'border-[#06B6D4]'
        }`}
      >
        <div
          className="rpg-bar-fill h-full w-full"
          style={{
            transform: `scaleX(${pct})`,
            background: hitFlash
              ? 'linear-gradient(90deg, #DC2626 0%, #FCA5A5 60%, #FFFFFF 100%)'
              : awakened
                ? 'linear-gradient(90deg, #991B1B 0%, #EF4444 58%, #A855F7 100%)'
                : isOpp
                  ? 'linear-gradient(90deg, #B45309 0%, #F59E0B 58%, #FDE68A 100%)'
                  : 'linear-gradient(90deg, #7C3AED 0%, #06B6D4 58%, #E6F5FF 100%)',
          }}
        />
      </div>

      {hitFlash && (
        <svg
          viewBox="0 0 60 18"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 right-0 w-16 h-5"
        >
          <polygon points="10,12 16,4 20,10" fill="#EF4444" />
          <polygon points="30,10 36,2 40,9" fill="#FDE68A" />
          <polygon points="48,14 55,6 57,13" fill="#FCA5A5" />
        </svg>
      )}

      <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[9px] font-black tabular-nums">
        <span className={awakened ? 'text-[#FCA5A5]' : isOpp ? 'text-[#FDE68A]' : 'text-[#67E8F9]'}>
          HP {hp}/{maxHp}
        </span>
        {shield > 0 && <span className="text-[#67E8F9] text-[8px]">· SHD +{shield}</span>}
        {awakened && <span className="text-[#EF4444] text-[8px]">· AWAKENED</span>}
      </div>
    </div>
  );
};

export const ArenaSpecialFxOverlay: React.FC<{
  activeSpecials: CardSpecial[];
  playerShieldGranted: number;
  opponentShieldGranted: number;
}> = ({ activeSpecials, playerShieldGranted, opponentShieldGranted }) => {
  const hasHeal = activeSpecials.includes('Heal');
  const hasDouble = activeSpecials.includes('Double Attack');
  const hasPierce = activeSpecials.includes('Pierce');
  const hasSteal = activeSpecials.includes('Steal');
  const hasDrain = activeSpecials.includes('Drain');

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[22] flex items-center justify-center overflow-hidden">
      <svg viewBox="0 0 220 260" fill="none" className="w-full h-full">
        <defs>
          <radialGradient id="shadedDrainOrb" cx="35%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor={hasSteal ? '#FDE68A' : '#C084FC'} />
            <stop offset="100%" stopColor="#3B0764" />
          </radialGradient>
        </defs>

        <g className="animate-clash-explosion" style={{ transformOrigin: '110px 130px' }}>
          <path
            d="M110 74A56 56 0 1 0 110 186A56 56 0 1 0 110 74ZM110 92A38 38 0 1 1 110 168A38 38 0 1 1 110 92Z"
            fill="#0D0618"
            fillOpacity="0.86"
          />
          <polygon
            points="110,82 124,112 156,104 134,130 162,150 128,148 118,178 106,148 72,156 92,130 64,110 98,112"
            fill="#7C3AED"
            fillOpacity="0.9"
          />
          <polygon
            points="110,94 120,118 144,114 126,130 144,146 120,142 110,166 100,142 76,146 94,130 76,114 100,118"
            fill="#F59E0B"
            fillOpacity="0.95"
          />
          <polygon
            points="110,108 116,124 132,124 120,132 126,146 110,138 94,146 100,132 88,124 104,124"
            fill="#FFFFFF"
          />
        </g>

        {hasDouble && (
          <g>
            <path d="M35 149C79 177 147 173 191 129C149 157 87 159 35 149Z" fill="#030206" fillOpacity="0.7" />
            <path d="M32 146C76 174 144 170 188 126C146 154 84 156 32 146Z" fill="#F59E0B" />
            <path d="M36 114C78 82 142 84 184 122C140 98 80 98 36 114Z" fill="#EF4444" />
            <path d="M52 144C86 162 136 160 172 132C136 150 90 152 52 144Z" fill="#E6F5FF" />
          </g>
        )}

        {hasPierce && (
          <g>
            <polygon points="109,222 121,222 118,58 111,58" fill="#030206" fillOpacity="0.75" />
            <polygon points="103,218 117,218 114,54 106,54" fill="#B91C1C" />
            <polygon points="103,218 107,218 108,54 106,54" fill="#FFF1F2" />
            <polygon points="109,218 112,218 111.5,54 109.5,54" fill="#450A0A" />
            <polygon points="110,16 129,62 110,50 91,62" fill="#DC2626" />
            <polygon points="110,16 110,50 91,62" fill="#FCA5A5" />
            <polygon points="110,22 120,54 110,48" fill="#450A0A" fillOpacity="0.45" />
            <polygon points="94,216 110,194 126,216 110,232" fill="#F97316" fillOpacity="0.9" />
            <polygon points="82,42 94,34 90,48" fill="#67E8F9" />
            <polygon points="138,42 126,34 130,48" fill="#0891B2" />
          </g>
        )}

        {hasHeal && (
          <g>
            <path d="M61 244C51 214 71 190 63 160L73 166C77 194 63 216 71 244Z" fill="#02060A" fillOpacity="0.55" />
            <path d="M58 242C48 212 68 188 60 158L70 164C74 192 60 214 68 242Z" fill="#10B981" fillOpacity="0.92" />
            <path d="M58 242C51 214 66 190 60 158L63 160C67 190 54 214 62 242Z" fill="#E6F5FF" fillOpacity="0.72" />
            <path d="M162 242C172 212 152 188 160 158L150 164C146 192 160 214 152 242Z" fill="#06B6D4" fillOpacity="0.92" />
            <polygon points="74,186 78,191 74,196 70,191" fill="#ECFDF5" />
            <polygon points="146,186 150,191 146,196 142,191" fill="#67E8F9" />
          </g>
        )}

        {(hasDrain || hasSteal) && (
          <g>
            <path d="M75 51C45 101 151 151 113 221C139 159 57 107 83 55Z" fill="#030206" fillOpacity="0.65" />
            <path d="M72 48C42 98 148 148 110 218C136 156 54 104 80 52Z" fill="#A855F7" fillOpacity="0.92" />
            <path
              d="M148 48C178 98 72 148 110 218C84 156 166 104 140 52Z"
              fill={hasSteal ? '#F59E0B' : '#06B6D4'}
              fillOpacity="0.9"
            />
            <circle cx="114" cy="168" r="12" fill="#020206" fillOpacity="0.82" />
            <circle cx="110" cy="164" r="12" fill="url(#shadedDrainOrb)" stroke="#E6F5FF" strokeWidth="1" />
            <polygon points="103,157 111,154 106,162" fill="#FFFFFF" fillOpacity="0.85" />
          </g>
        )}
      </svg>

      {playerShieldGranted > 0 && (
        <div className="absolute bottom-3 left-3">
          <ShieldBarrierFxSvg tint="cyan" className="w-12 h-14" />
        </div>
      )}
      {opponentShieldGranted > 0 && (
        <div className="absolute top-3 right-3">
          <ShieldBarrierFxSvg tint="gold" className="w-12 h-14" />
        </div>
      )}
    </div>
  );
};
