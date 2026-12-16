import React from 'react';
import type { CardRarity, CardSpecial } from './gameState';

interface IconProps {
  className?: string;
}

/* ------------------------------------------------------------------ */
/* 1. REAL HEATER SHIELD (Rank Crest, Stance Badge, Battle Shield FX) */
/* ------------------------------------------------------------------ */

export const RankCrestShield: React.FC<{ rank: string; className?: string }> = ({
  rank,
  className = 'w-11 h-12',
}) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <svg viewBox="0 0 48 54" fill="none" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="heaterRimGrad" x1="4" y1="3" x2="44" y2="51" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="0.3" stopColor="#67E8F9" />
          <stop offset="0.7" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#3B0764" />
        </linearGradient>
        <linearGradient id="heaterFieldGrad" x1="8" y1="6" x2="40" y2="47" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2E1B69" />
          <stop offset="0.5" stopColor="#141630" />
          <stop offset="100%" stopColor="#05060C" />
        </linearGradient>
      </defs>
      {/* Classic heater silhouette */}
      <path
        d="M24 3C17.8 5.8 10.6 6.2 5.2 4.8L6.5 24C8 35.6 14.8 44.5 24 50.2C33.2 44.5 40 35.6 41.5 24L42.8 4.8C37.4 6.2 30.2 5.8 24 3Z"
        fill="#0A0D18"
        stroke="url(#heaterRimGrad)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Inner metallic bevel + indigo/purple core */}
      <path
        d="M24 6C18.3 8.4 11.8 8.7 7.4 7.6L8.6 23.8C9.9 34.1 16 42 24 46.8C32 42 38.1 34.1 39.4 23.8L40.6 7.6C36.2 8.7 29.7 8.4 24 6Z"
        fill="url(#heaterFieldGrad)"
        stroke="#64748B"
        strokeOpacity="0.65"
        strokeWidth="1"
      />
      {/* Diagonal specular sheen */}
      <polygon points="8,16 26,6 34,10 10,25" fill="#FFFFFF" fillOpacity="0.14" />
      {/* Cracked metallic fissures */}
      <path d="M10.5 18.5L15.2 21L13.6 24.2" stroke="#94A3B8" strokeOpacity="0.6" strokeWidth="1.1" />
      <path d="M37.5 26L33 24L34.5 21.5" stroke="#06B6D4" strokeOpacity="0.6" strokeWidth="1.1" />
      <path d="M24 44.8V38.8L22 36.2" stroke="#A78BFA" strokeOpacity="0.65" strokeWidth="1.1" />
      {/* Corner rivets + keystone jewel */}
      <circle cx="11" cy="11" r="1.35" fill="#E2E8F0" />
      <circle cx="37" cy="11" r="1.35" fill="#E2E8F0" />
      <circle cx="24" cy="7.5" r="1.4" fill="#67E8F9" />
    </svg>
    <span className="absolute inset-0 flex items-center justify-center pb-0.5 font-mono text-[15px] font-black tracking-tight text-[#F8FAFC]">
      {rank}
    </span>
  </div>
);

export const HeroRankCrestSvg: React.FC<{ rank: string; className?: string }> = ({
  rank,
  className = 'w-28 h-30',
}) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <svg viewBox="0 0 120 128" fill="none" className="relative z-10 w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="heroShieldMetal" x1="16" y1="8" x2="104" y2="118" gradientUnits="userSpaceOnUse">
          <stop stopColor="#475569" />
          <stop offset="0.3" stopColor="#1E223B" />
          <stop offset="0.75" stopColor="#0F1120" />
          <stop offset="1" stopColor="#05060C" />
        </linearGradient>
        <linearGradient id="heroShieldEdge" x1="16" y1="8" x2="104" y2="118" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F8FAFC" />
          <stop offset="0.35" stopColor="#06B6D4" />
          <stop offset="0.7" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#4C1D95" />
        </linearGradient>
        <radialGradient id="heroShieldCore" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.82" />
          <stop offset="60%" stopColor="#6D28D9" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#070812" stopOpacity="0" />
        </radialGradient>
      </defs>
      <polygon points="60,4 74,14 60,18 46,14" fill="#06B6D4" fillOpacity="0.24" />
      <path d="M18 34L4 22L10 46L22 52Z" fill="#1E293B" stroke="#06B6D4" strokeOpacity="0.7" strokeWidth="1.2" />
      <path d="M102 34L116 22L110 46L98 52Z" fill="#1E293B" stroke="#06B6D4" strokeOpacity="0.7" strokeWidth="1.2" />
      <path d="M22 66L7 72L16 88L27 84Z" fill="#1E1B4B" stroke="#8B5CF6" strokeOpacity="0.7" strokeWidth="1.1" />
      <path d="M98 66L113 72L104 88L93 84Z" fill="#1E1B4B" stroke="#8B5CF6" strokeOpacity="0.7" strokeWidth="1.1" />
      <polygon points="60,2 70,16 60,22 50,16" fill="#06B6D4" fillOpacity="0.35" stroke="#E0F2FE" strokeWidth="1.3" />
      <path
        d="M60 12C44 19 29 20 17 17L20 62C23.5 89.5 39 108.5 60 120C81 108.5 96.5 89.5 100 62L103 17C91 20 76 19 60 12Z"
        fill="url(#heroShieldMetal)"
        stroke="url(#heroShieldEdge)"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M60 22C47 27.5 34.5 28.5 26 26.5L28.5 61C31.5 83.2 43.8 98.4 60 107.6C76.2 98.4 88.5 83.2 91.5 61L94 26.5C85.5 28.5 73 27.5 60 22Z"
        fill="url(#heroShieldCore)"
        stroke="#A78BFA"
        strokeOpacity="0.75"
        strokeWidth="1.4"
      />
      <polygon points="24,42 74,21 90,29 27,64" fill="#FFFFFF" fillOpacity="0.14" />
      <path d="M27 48L39 54L34 62M93 58L82 54L86 45M60 107V91L54 84" stroke="#94A3B8" strokeOpacity="0.65" strokeWidth="1.4" />
      <circle cx="31" cy="31" r="2.2" fill="#E2E8F0" />
      <circle cx="89" cy="31" r="2.2" fill="#E2E8F0" />
      <circle cx="60" cy="23" r="2.4" fill="#06B6D4" />
    </svg>
    <span className="rpg-engraved-title absolute inset-0 z-20 flex items-center justify-center pt-1 text-[40px] font-black tracking-tight text-[#F8FAFC]">
      {rank}
    </span>
  </div>
);

export const ShieldBarrierFxSvg: React.FC<{ tint?: 'cyan' | 'gold'; className?: string }> = ({
  tint = 'cyan',
  className = 'w-16 h-18',
}) => {
  const rim = tint === 'gold' ? '#FDE68A' : '#67E8F9';
  const mid = tint === 'gold' ? '#F59E0B' : '#06B6D4';
  const dark = tint === 'gold' ? '#78350F' : '#083344';
  return (
    <svg viewBox="0 0 64 72" fill="none" className={className} aria-hidden="true">
      {/* Solid layered heater energy dome with hexagonal barrier plates */}
      <path
        d="M32 3C23 7.5 13 8 5 6L7.5 32.5C9.5 48.5 19.2 60.5 32 68.5C44.8 60.5 54.5 48.5 56.5 32.5L59 6C51 8 41 7.5 32 3Z"
        fill={dark}
        fillOpacity="0.72"
        stroke={rim}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M32 8C24.5 11.5 16 12 10 10.5L12 31.8C13.6 44.5 21.5 54.5 32 61.5C42.5 54.5 50.4 44.5 52 31.8L54 10.5C48 12 39.5 11.5 32 8Z"
        fill={mid}
        fillOpacity="0.34"
      />
      {/* Hexagonal barrier armor plates */}
      <polygon points="32,14 42,20 42,32 32,38 22,32 22,20" fill={rim} fillOpacity="0.28" stroke={rim} strokeOpacity="0.75" strokeWidth="1" />
      <polygon points="21,33 31,39 31,50 21,55 13,44" fill={mid} fillOpacity="0.28" stroke={rim} strokeOpacity="0.55" strokeWidth="0.9" />
      <polygon points="43,33 51,44 43,55 33,50 33,39" fill={mid} fillOpacity="0.28" stroke={rim} strokeOpacity="0.55" strokeWidth="0.9" />
      {/* Glossy diagonal barrier highlight */}
      <polygon points="10,16 32,8 40,12 12,26" fill="#FFFFFF" fillOpacity="0.34" />
      <polygon points="32,20 39,28 32,40 25,28" fill="#FFFFFF" fillOpacity="0.65" />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* 2. REAL CROSSED GREATSWORDS (Arena Duel & Tactical Actions)        */
/* ------------------------------------------------------------------ */

export const ArenaDuelEmblem: React.FC<IconProps> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="gsSteelCrimson" x1="6" y1="6" x2="36" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="0.35" stopColor="#94A3B8" />
        <stop offset="0.72" stopColor="#EF4444" />
        <stop offset="100%" stopColor="#450A0A" />
      </linearGradient>
      <linearGradient id="gsSteelViolet" x1="38" y1="6" x2="8" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="0.35" stopColor="#CBD5E1" />
        <stop offset="0.72" stopColor="#8B5CF6" />
        <stop offset="100%" stopColor="#2E1065" />
      </linearGradient>
    </defs>
    <circle cx="22" cy="22" r="17" fill="#EF4444" fillOpacity="0.1" stroke="#EF4444" strokeOpacity="0.45" strokeWidth="1.4" />

    {/* Sword 1 */}
    <path
      d="M6 5L12.5 6.8L31.5 25.8L27.5 29.8L8.5 10.8L6 5Z"
      fill="url(#gsSteelCrimson)"
      stroke="#FECACA"
      strokeWidth="1"
      strokeLinejoin="round"
    />
    <path d="M11 10L27.5 26.5" stroke="#450A0A" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M13 8L15.5 7M17.5 12.5L20 11.5M22 17L24.5 16" stroke="#FCA5A5" strokeWidth="1.1" />
    <path d="M24 32.5C27 29.5 31 25.5 34 22.5L35 24.5L26 33.5Z" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="0.9" />
    <path d="M30.5 29.5L36.5 35.5" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
    <polygon points="37.5,34.5 40,37 37.5,39.5 35,37" fill="#FDE68A" stroke="#F59E0B" strokeWidth="0.8" />

    {/* Sword 2 */}
    <path
      d="M38 5L31.5 6.8L12.5 25.8L16.5 29.8L35.5 10.8L38 5Z"
      fill="url(#gsSteelViolet)"
      stroke="#E9D5FF"
      strokeWidth="1"
      strokeLinejoin="round"
    />
    <path d="M33 10L16.5 26.5" stroke="#2E1065" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M31 8L28.5 7M26.5 12.5L24 11.5M22 17L19.5 16" stroke="#C4B5FD" strokeWidth="1.1" />
    <path d="M20 32.5C17 29.5 13 25.5 10 22.5L9 24.5L18 33.5Z" fill="#8B5CF6" stroke="#DDD6FE" strokeWidth="0.9" />
    <path d="M13.5 29.5L7.5 35.5" stroke="#312E81" strokeWidth="3.2" strokeLinecap="round" />
    <polygon points="6.5,34.5 9,37 6.5,39.5 4,37" fill="#E9D5FF" stroke="#8B5CF6" strokeWidth="0.8" />

    {/* Clash spark */}
    <path d="M22 12L23.8 17.2L29 19L23.8 20.8L22 26L20.2 20.8L15 19L20.2 17.2L22 12Z" fill="#F8FAFC" />
  </svg>
);

export const ArenaShieldSwordsIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 5C12 6.8 8 7 5.5 6L6.5 16C7.5 21.8 11 26 16 28.8C21 26 24.5 21.8 25.5 16L26.5 6C24 7 20 6.8 16 5Z"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M5 4L24 23M20 25L26 19M22 22L27 27" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M27 4L8 23M12 25L6 19M10 22L5 27" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    <circle cx="16" cy="15.5" r="2.2" fill="currentColor" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* 3. REAL ACTION / STANCE / SPECIAL / DOCK SCULPTED ICONS            */
/* ------------------------------------------------------------------ */

export const StrikeSwordIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="strikeBlade" x1="6" y1="4" x2="25" y2="25" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="0.45" stopColor="#FCA5A5" />
        <stop offset="100%" stopColor="#EF4444" />
      </linearGradient>
    </defs>
    <path d="M5 20C9 26 18 28 27 22" stroke="#FCA5A5" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
    <path
      d="M25 4L19.5 6.2L9.5 16.2L13.5 20.2L23.5 10.2L25 4Z"
      fill="url(#strikeBlade)"
      stroke="#FEF2F2"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    <path d="M21.5 7.5L12.5 16.5" stroke="#7F1D1D" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M8 15L15 22L13.5 23.5L6.5 16.5Z" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="0.8" />
    <path d="M10.5 19.5L5.5 24.5" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
    <polygon points="4.5,23.5 6.5,25.5 4.5,27.5 2.5,25.5" fill="#FDE68A" />
  </svg>
);

export const GuardShieldIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="guardHeater" x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#67E8F9" />
        <stop offset="0.5" stopColor="#0891B2" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
    </defs>
    <g transform="rotate(-6 16 16)">
      <path
        d="M16 4C11.8 6.2 7.5 6.5 5 5.4L6 16.2C7 22.8 10.8 27.2 16 30C21.2 27.2 25 22.8 26 16.2L27 5.4C24.5 6.5 20.2 6.2 16 4Z"
        fill="url(#guardHeater)"
        fillOpacity="0.34"
        stroke="#67E8F9"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M16 8C12.8 9.6 9.8 9.8 8 9L8.8 16C9.6 20.8 12.4 24 16 26C19.6 24 22.4 20.8 23.2 16L24 9C22.2 9.8 19.2 9.6 16 8Z"
        fill="#082F49"
        stroke="#A5F3FC"
        strokeOpacity="0.65"
        strokeWidth="1"
      />
      <polygon points="16,12 19.5,16.5 16,21.5 12.5,16.5" fill="#67E8F9" fillOpacity="0.72" />
    </g>
  </svg>
);

export const ChannelEyeIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <polygon points="16,1 20,7 27,5 25,12 31,16 25,20 27,27 20,25 16,31 12,25 5,27 7,20 1,16 7,12 5,5 12,7" fill="#4C1D95" fillOpacity="0.55" />
    <path
      d="M4 16C7.8 9.8 11.8 7.5 16 7.5C20.2 7.5 24.2 9.8 28 16C24.2 22.2 20.2 24.5 16 24.5C11.8 24.5 7.8 22.2 4 16Z"
      fill="#2E1065"
      stroke="#DDD6FE"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="16" r="5" fill="#8B5CF6" />
    <circle cx="16" cy="16" r="3" fill="#06B6D4" />
    <polygon points="16,12 18,16 16,20 14,16" fill="#F8FAFC" />
  </svg>
);

export const SpecialIcon: React.FC<{ special: CardSpecial; className?: string }> = ({
  special,
  className = 'w-6 h-6',
}) => {
  switch (special) {
    case 'Heal':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" fill="#064E3B" fillOpacity="0.5" stroke="#34D399" strokeWidth="1.6" />
          <path d="M16 8L19 13L24 16L19 19L16 24L13 19L8 16L13 13L16 8Z" fill="#6EE7B7" stroke="#ECFEFF" strokeWidth="1" />
          <circle cx="16" cy="16" r="2.2" fill="#FFFFFF" />
        </svg>
      );
    case 'Shield':
      return <ShieldBarrierFxSvg tint="cyan" className={className} />;
    case 'Double Attack':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5 23C10 27 21 26 27 19" stroke="#F59E0B" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M8 6L13 7.5L23 17.5L20 20.5L10 10.5L8 6Z" fill="#FCA5A5" stroke="#FFF" strokeWidth="0.9" />
          <path d="M24 6L19 7.5L9 17.5L12 20.5L22 10.5L24 6Z" fill="#C4B5FD" stroke="#FFF" strokeWidth="0.9" />
          <polygon points="16,12 18,16 16,20 14,16" fill="#FDE68A" />
        </svg>
      );
    case 'Steal':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="#2E1065" fillOpacity="0.6" stroke="#C4B5FD" strokeWidth="1.4" />
          <path d="M8 21C11 12 20 12 23 8" stroke="#A78BFA" strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="24,6 25,13 19,10" fill="#67E8F9" />
          <circle cx="10" cy="21" r="3.2" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1" />
        </svg>
      );
    case 'Pierce':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon points="17,5 23,16 17,27 20,16" fill="#06B6D4" fillOpacity="0.55" />
          <polygon points="3,14 21,14 21,18 3,18" fill="#DC2626" />
          <polygon points="29,16 19,10 22,16 19,22" fill="#FCA5A5" />
          <polygon points="27,16 21,13 21,19" fill="#FFFFFF" />
        </svg>
      );
    case 'Drain':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="#3B0764" fillOpacity="0.6" stroke="#A78BFA" strokeWidth="1.5" />
          <path d="M7 10C12 10 14 14 16 16C18 18 20 22 25 22" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M25 10C20 10 18 14 16 16C14 18 12 22 7 22" stroke="#8B5CF6" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="16" cy="16" r="3.4" fill="#05060C" stroke="#E9D5FF" strokeWidth="1.4" />
        </svg>
      );
  }
};

export const CoreShardIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <polygon points="12,1.5 19.5,9.5 12,10.5" fill="#DDD6FE" fillOpacity="0.9" />
    <polygon points="12,1.5 4.5,9.5 12,10.5" fill="#A78BFA" />
    <polygon points="4.5,9.5 12,10.5 12,22.5" fill="#7C3AED" />
    <polygon points="19.5,9.5 12,10.5 12,22.5" fill="#5B21B6" />
    <path d="M12 1.5L19.5 9.5L12 22.5L4.5 9.5L12 1.5Z" stroke="#DDD6FE" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M4.5 9.5L12 10.5L19.5 9.5M12 1.5V22.5" stroke="#F5F3FF" strokeOpacity="0.6" strokeWidth="0.9" />
  </svg>
);

export const InsightGemIcon: React.FC<{ filled: boolean; className?: string }> = ({
  filled,
  className = 'w-4 h-4',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <polygon
      points="12,2 21,12 12,22 3,12"
      fill={filled ? '#7C3AED' : '#0B0B15'}
      stroke={filled ? '#67E8F9' : '#334155'}
      strokeWidth="1.4"
    />
    <polygon
      points="12,5.5 17.5,12 12,18.5 6.5,12"
      fill={filled ? '#06B6D4' : '#111827'}
      fillOpacity={filled ? '0.45' : '0.65'}
      stroke={filled ? '#C4B5FD' : '#475569'}
      strokeWidth="0.95"
    />
    {filled && <circle cx="12" cy="12" r="2.2" fill="#F8FAFC" />}
  </svg>
);

export const CrimsonGateSigil: React.FC<IconProps> = ({ className = 'w-56 h-56' }) => (
  <svg viewBox="0 0 220 220" fill="none" className={`${className} animate-sigil-spin opacity-80`} aria-hidden="true">
    <circle cx="110" cy="110" r="104" stroke="#06B6D4" strokeOpacity="0.28" strokeWidth="1.4" />
    <circle cx="110" cy="110" r="90" stroke="#EF4444" strokeOpacity="0.24" strokeWidth="1.6" />
    <circle cx="110" cy="110" r="64" stroke="#A78BFA" strokeOpacity="0.28" strokeWidth="1.2" />
    <polygon points="110,24 184,152 36,152" stroke="#8B5CF6" strokeOpacity="0.26" strokeWidth="1.2" />
    <polygon points="110,196 184,68 36,68" stroke="#EF4444" strokeOpacity="0.22" strokeWidth="1.2" />
    <ellipse cx="110" cy="110" rx="18" ry="34" fill="#EF4444" fillOpacity="0.14" stroke="#EF4444" strokeOpacity="0.4" />
  </svg>
);

export const ShadowDeckEmblem: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <rect x="6" y="10" width="13" height="19" rx="1" transform="rotate(-12 6 10)" fill="#131129" stroke="#6D28D9" strokeWidth="1.2" />
    <rect x="17" y="8" width="13" height="19" rx="1" transform="rotate(10 17 8)" fill="#171433" stroke="#7C3AED" strokeWidth="1.2" />
    <path d="M13 8H24L25.5 9.5V27.5L24 29H13L11.5 27.5V9.5L13 8Z" fill="#1E1B4B" stroke="#C4B5FD" strokeWidth="1.4" />
    <path d="M18.5 13.5L21.5 18.5L18.5 23.5L15.5 18.5L18.5 13.5Z" fill="#8B5CF6" stroke="#E9D5FF" strokeWidth="1" />
    <circle cx="18.5" cy="18.5" r="1.5" fill="#F8FAFC" />
  </svg>
);

export const SummonPackEmblem: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path d="M9 4H27L29 8V28L27 32H9L7 28V8L9 4Z" fill="#141326" stroke="#F59E0B" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M8 9H28M8 27H28" stroke="#FDE68A" strokeOpacity="0.65" strokeWidth="1.2" />
    <polygon points="8,11 28,23 28,25 8,13" fill="#F59E0B" fillOpacity="0.65" />
    <polygon points="28,11 8,23 8,25 28,13" fill="#F59E0B" fillOpacity="0.65" />
    <polygon points="18,12.5 23.5,18 18,23.5 12.5,18" fill="#92400E" stroke="#FDE68A" strokeWidth="1.3" />
    <circle cx="18" cy="18" r="2.2" fill="#FDE68A" />
  </svg>
);

export const SkillsConstellationEmblem: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <circle cx="16" cy="16" r="13" stroke="#8B5CF6" strokeOpacity="0.5" strokeWidth="1.3" />
    <polygon points="16,4 26,22 6,22" stroke="#A78BFA" strokeOpacity="0.6" strokeWidth="1.2" />
    <polygon points="16,28 26,10 6,10" stroke="#06B6D4" strokeOpacity="0.6" strokeWidth="1.2" />
    <path d="M16 6L18.4 13.6L26 16L18.4 18.4L16 26L13.6 18.4L6 16L13.6 13.6L16 6Z" fill="#8B5CF6" fillOpacity="0.65" stroke="#E9D5FF" strokeWidth="1.2" />
    <circle cx="16" cy="16" r="2.3" fill="#F8FAFC" />
  </svg>
);

export const QuestsBurningScrollEmblem: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path d="M8 6H24L25 10L23.5 14L25 18L23 24L20 26H8L7 22L8.5 16L7 10L8 6Z" fill="#121828" stroke="#06B6D4" strokeWidth="1.4" strokeLinejoin="round" />
    <rect x="6" y="4" width="20" height="3.2" rx="1" fill="#1E293B" stroke="#67E8F9" strokeWidth="1.1" />
    <rect x="6" y="25" width="18" height="3.2" rx="1" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.1" />
    <path d="M11 11.5H20M11 15.5H18M11 19.5H16" stroke="#67E8F9" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="19.5" cy="20" r="2.1" fill="#EF4444" stroke="#FCA5A5" strokeWidth="0.9" />
  </svg>
);

export const BaseCitadelIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path d="M3 24H25M5 21H23" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M6 21V11L8 9V6L10.5 7.5V12H8" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M22 21V11L20 9V6L17.5 7.5V12H20" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M10.5 21V13.5L14 10L17.5 13.5V21" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <polygon points="14,3 16.5,6 14,8.5 11.5,6" fill="currentColor" fillOpacity="0.9" />
    <ellipse cx="14" cy="17" rx="1.8" ry="3" fill="currentColor" fillOpacity="0.55" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);

export const DeckTarotIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="6" width="11" height="16" rx="1" transform="rotate(-10 4 6)" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2" />
    <rect x="13" y="5" width="11" height="16" rx="1" transform="rotate(9 13 5)" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.75" strokeWidth="1.2" />
    <rect x="8.5" y="5.5" width="12" height="18" rx="1" fill="#0B0B16" stroke="currentColor" strokeWidth="1.6" />
    <path d="M11 14.5C12.3 12.7 13.3 12 14.5 12C15.7 12 16.7 12.7 18 14.5C16.7 16.3 15.7 17 14.5 17C13.3 17 12.3 16.3 11 14.5Z" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="14.5" cy="14.5" r="1.5" fill="currentColor" />
  </svg>
);

export const ProfileMonarchMaskIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path d="M14 2.5L22.5 8.5L24 19L19.5 24.5H8.5L4 19L5.5 8.5L14 2.5Z" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <polygon points="14,5 16.5,8.5 14,11.5 11.5,8.5" fill="currentColor" />
    <path d="M7.5 12.5L14 14.5L20.5 12.5L18.5 21.5L14 23.5L9.5 21.5L7.5 12.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M10 15.5L12.5 16.2M18 15.5L15.5 16.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const GearIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M10.2 2.5H13.8L14.5 5.2C15.2 5.4 15.9 5.8 16.5 6.3L19.1 5.2L21 8.3L18.8 10.1C19 10.7 19.1 11.3 19.1 12C19.1 12.7 19 13.3 18.8 13.9L21 15.7L19.1 18.8L16.5 17.7C15.9 18.2 15.2 18.6 14.5 18.8L13.8 21.5H10.2L9.5 18.8C8.8 18.6 8.1 18.2 7.5 17.7L4.9 18.8L3 15.7L5.2 13.9C5 13.3 4.9 12.7 4.9 12C4.9 11.3 5 10.7 5.2 10.1L3 8.3L4.9 5.2L7.5 6.3C8.1 5.8 8.8 5.4 9.5 5.2L10.2 2.5Z"
      fill="#1E293B"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12" r="3.4" fill="#0B0E18" stroke="#67E8F9" strokeWidth="1.3" />
    <circle cx="12" cy="12" r="1.2" fill="#E0F2FE" />
  </svg>
);

export const CloseRuneIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <polygon points="12,2 22,12 12,22 2,12" fill="#0F172A" fillOpacity="0.65" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.3" />
    <path d="M8.5 8.5L15.5 15.5M15.5 8.5L8.5 15.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="12" r="1.3" fill="currentColor" />
  </svg>
);

export const StanceAggressiveIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <StrikeSwordIcon className={className} />
);

export const StanceDefensiveIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <GuardShieldIcon className={className} />
);

export const StanceBalancedIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <ChannelEyeIcon className={className} />
);

export const LockedRunePadlockIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M8 11V7.5A4 4 0 0 1 16 7.5V11" stroke="currentColor" strokeWidth="1.7" />
    <rect x="5" y="11" width="14" height="10" rx="1.5" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
    <polygon points="12,13.5 14,16 12,18.5 10,16" fill="currentColor" />
  </svg>
);

export const WorldAstralBackdrop: React.FC<IconProps> = ({ className = 'w-[420px] h-[420px]' }) => (
  <svg viewBox="0 0 400 400" fill="none" className={className} aria-hidden="true">
    <circle cx="200" cy="200" r="190" stroke="#8B5CF6" strokeOpacity="0.16" strokeWidth="1.4" />
    <circle cx="200" cy="200" r="165" stroke="#06B6D4" strokeOpacity="0.12" strokeWidth="1.1" />
    <circle cx="200" cy="200" r="132" stroke="#8B5CF6" strokeOpacity="0.18" strokeWidth="1.6" />
    <polygon points="200,26 350,286 50,286" stroke="#8B5CF6" strokeOpacity="0.13" strokeWidth="1.1" />
    <polygon points="200,374 350,114 50,114" stroke="#06B6D4" strokeOpacity="0.11" strokeWidth="1.1" />
  </svg>
);

export const MonolithHorizonSvg: React.FC<IconProps> = ({ className = 'w-full h-56' }) => (
  <svg viewBox="0 0 430 220" preserveAspectRatio="none" fill="none" className={className} aria-hidden="true">
    <path
      d="M0 220V145L28 110L48 135V72L76 34L98 78V152L134 128L156 158V88L182 52L204 94V156L228 140L256 76L284 42L308 92V150L342 122L364 148V64L394 26L416 74V138L430 124V220H0Z"
      fill="#161436"
      fillOpacity="0.35"
    />
    <path d="M76 34V185M182 52V188M284 42V186M394 26V182" stroke="#06B6D4" strokeOpacity="0.16" strokeWidth="1" />
  </svg>
);

export const SculptedCornerPlate: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  accent: string;
}> = ({ position, accent }) => {
  const posClass =
    position === 'tl'
      ? '-top-1 -left-1'
      : position === 'tr'
        ? '-top-1 -right-1 scale-x-[-1]'
        : position === 'bl'
          ? '-bottom-1 -left-1 scale-y-[-1]'
          : '-bottom-1 -right-1 scale-[-1]';
  return (
    <svg viewBox="0 0 36 36" fill="none" className={`pointer-events-none absolute w-8 h-8 z-30 ${posClass}`} aria-hidden="true">
      <path d="M2 32V10L10 2H32L27 7H12L7 12V27L2 32Z" fill="#1E2238" stroke="#94A3B8" strokeOpacity="0.55" strokeWidth="1" />
      <path d="M5 24V11.5L11.5 5H24" stroke={accent} strokeWidth="2" strokeLinecap="square" />
      <polygon points="10.5,2.5 14,2.5 11.5,5.5 8,5.5" fill="#F8FAFC" fillOpacity="0.85" />
      <circle cx="5" cy="11.5" r="1.4" fill={accent} />
    </svg>
  );
};

export const VexBossCrestSvg: React.FC<IconProps> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="vexAura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#EF4444" stopOpacity="0.55" />
        <stop offset="65%" stopColor="#7F1D1D" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#07070D" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="vexCloak" x1="30" y1="22" x2="90" y2="104" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4A0E1B" />
        <stop offset="0.5" stopColor="#1D0A16" />
        <stop offset="1" stopColor="#07070D" />
      </linearGradient>
    </defs>
    <circle cx="60" cy="60" r="54" fill="url(#vexAura)" />
    {/* Solid inlaid crimson bronze ring segments */}
    <path d="M60 8A52 52 0 0 1 108 44L102 47A46 46 0 0 0 60 14Z" fill="#F59E0B" fillOpacity="0.55" />
    <path d="M60 8A52 52 0 0 0 12 44L18 47A46 46 0 0 1 60 14Z" fill="#EF4444" fillOpacity="0.6" />
    <path d="M60 112A52 52 0 0 1 16 82L22 79A46 46 0 0 0 60 106Z" fill="#EF4444" fillOpacity="0.5" />
    <path d="M60 112A52 52 0 0 0 104 82L98 79A46 46 0 0 1 60 106Z" fill="#F59E0B" fillOpacity="0.5" />
    <path d="M60 16L90 40L98 92L76 106H44L22 92L30 40L60 16Z" fill="url(#vexCloak)" stroke="#F59E0B" strokeOpacity="0.72" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M36 56L60 44L84 56L75 88L60 98L45 88L36 56Z" fill="#0A0610" stroke="#EF4444" strokeWidth="1.6" />
    <polygon points="18,44 35,52 26,68" fill="#F59E0B" fillOpacity="0.85" />
    <polygon points="102,44 85,52 94,68" fill="#F59E0B" fillOpacity="0.85" />
    <path d="M44 63L55 67L46 70Z" fill="#FCA5A5" />
    <path d="M76 63L65 67L74 70Z" fill="#FCA5A5" />
    <path d="M60 26L66 37L60 46L54 37L60 26Z" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1" />
  </svg>
);

export const IgrisShadowCardArt: React.FC<IconProps> = ({ className = 'w-28 h-32' }) => (
  <svg viewBox="0 0 120 136" fill="none" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="igrisAura" cx="50%" cy="48%" r="52%">
        <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.52" />
        <stop offset="65%" stopColor="#4C1D95" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#07070D" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="igrisBlade" x1="60" y1="8" x2="60" y2="124" gradientUnits="userSpaceOnUse">
        <stop stopColor="#E9D5FF" />
        <stop offset="0.5" stopColor="#8B5CF6" />
        <stop offset="1" stopColor="#3B0764" />
      </linearGradient>
    </defs>
    <circle cx="60" cy="68" r="56" fill="url(#igrisAura)" />
    <path d="M32 108C20 82 36 60 24 32" stroke="#8B5CF6" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
    <path d="M88 108C100 82 84 60 96 32" stroke="#A78BFA" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
    <path d="M60 18L76 34L72 58L94 74L86 112H34L26 74L48 58L44 34L60 18Z" fill="#0D0A1A" stroke="#C4B5FD" strokeOpacity="0.72" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M60 18C68 12 82 14 90 28C78 24 70 28 64 34Z" fill="#EF4444" fillOpacity="0.88" />
    <path d="M49 46L60 50L71 46" stroke="#A78BFA" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M60 56L64 64L62 124H58L56 64L60 56Z" fill="url(#igrisBlade)" stroke="#F5F3FF" strokeWidth="1" />
    <path d="M46 68H74" stroke="#DDD6FE" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

export const LiquidDropletsSvg: React.FC<{ accent: string }> = ({ accent }) => (
  <svg viewBox="0 0 320 26" fill="none" preserveAspectRatio="none" className="pointer-events-none absolute top-0 left-0 right-0 w-full h-6 z-30" aria-hidden="true">
    <ellipse cx="22" cy="5.5" rx="3.4" ry="2.1" fill={accent} fillOpacity="0.35" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.6" />
    <circle cx="20.9" cy="4.8" r="0.85" fill="#FFFFFF" fillOpacity="0.95" />
    <ellipse cx="96" cy="3.2" rx="4.2" ry="1.8" fill="#67E8F9" fillOpacity="0.3" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.6" />
    <circle cx="94.5" cy="2.6" r="0.9" fill="#FFFFFF" fillOpacity="0.95" />
    <ellipse cx="228" cy="3.4" rx="3.8" ry="1.9" fill={accent} fillOpacity="0.32" stroke="#FFFFFF" strokeOpacity="0.42" strokeWidth="0.6" />
    <circle cx="226.7" cy="2.7" r="0.8" fill="#FFFFFF" fillOpacity="0.9" />
    <ellipse cx="298" cy="6.2" rx="2.8" ry="2.4" fill="#67E8F9" fillOpacity="0.35" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="0.6" />
    <circle cx="297" cy="5.3" r="0.85" fill="#FFFFFF" fillOpacity="0.95" />
  </svg>
);

export const CardRarityGem: React.FC<{ rarity: CardRarity; className?: string }> = ({
  rarity,
  className = 'w-3.5 h-3.5',
}) => {
  const colors: Record<CardRarity, { fill: string; stroke: string; core: string }> = {
    COMMON: { fill: '#475569', stroke: '#CBD5E1', core: '#E2E8F0' },
    RARE: { fill: '#0891B2', stroke: '#67E8F9', core: '#ECFEFF' },
    EPIC: { fill: '#7C3AED', stroke: '#DDD6FE', core: '#F5F3FF' },
    LEGENDARY: { fill: '#D97706', stroke: '#FEF3C7', core: '#FFFBEB' },
    SHADOW: { fill: '#4C1D95', stroke: '#EF4444', core: '#E9D5FF' },
  };
  const c = colors[rarity];
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      {rarity === 'LEGENDARY' && (
        <path d="M8 0.5V2.5M8 13.5V15.5M0.5 8H2.5M13.5 8H15.5" stroke="#FDE68A" strokeWidth="1.2" strokeLinecap="round" />
      )}
      <polygon points="8,1.5 14,8 8,14.5 2,8" fill={c.fill} stroke={c.stroke} strokeWidth="1.2" />
      <polygon points="8,4.2 11.2,8 8,11.8 4.8,8" fill={c.core} fillOpacity="0.85" />
    </svg>
  );
};

export type CardArchetype = 'knight' | 'hound' | 'shadow' | 'guardian' | 'arcane' | 'reaver';

export function resolveCardArchetype(name: string, special: CardSpecial, rarity: CardRarity): CardArchetype {
  if (rarity === 'SHADOW') return 'shadow';
  const lower = name.toLowerCase();
  if (lower.includes('igris') || lower.includes('sovereign') || lower.includes('knight') || lower.includes('blade')) {
    return 'knight';
  }
  if (lower.includes('wolf') || lower.includes('cerberus') || lower.includes('fang')) return 'hound';
  if (lower.includes('reaver') || lower.includes('leech')) return 'reaver';
  if (special === 'Shield' || lower.includes('ruler') || lower.includes('aegis') || lower.includes('ward')) {
    return 'guardian';
  }
  if (
    special === 'Heal' ||
    special === 'Drain' ||
    special === 'Steal' ||
    lower.includes('elixir') ||
    lower.includes('pulse') ||
    lower.includes('extraction')
  ) {
    return 'arcane';
  }
  return 'knight';
}

export const CardArchetypeArt: React.FC<{
  name: string;
  special: CardSpecial;
  rarity: CardRarity;
  className?: string;
}> = ({ name, special, rarity, className = 'w-full h-full' }) => {
  const archetype = resolveCardArchetype(name, special, rarity);
  const isShadow = rarity === 'SHADOW';
  const isHeal = special === 'Heal';
  const uid = `${archetype}-${isShadow ? 'shd' : isHeal ? 'heal' : 'std'}`;

  return (
    <svg viewBox="0 0 120 96" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`sky-${uid}`} cx="50%" cy="38%" r="68%">
          <stop
            offset="0%"
            stopColor={
              isShadow
                ? '#7C3AED'
                : archetype === 'hound' || archetype === 'reaver'
                  ? '#F97316'
                  : archetype === 'guardian'
                    ? '#06B6D4'
                    : archetype === 'arcane'
                      ? isHeal
                        ? '#10B981'
                        : '#8B5CF6'
                      : '#DC2626'
            }
            stopOpacity="0.72"
          />
          <stop
            offset="48%"
            stopColor={
              isShadow
                ? '#3B0764'
                : archetype === 'hound' || archetype === 'reaver'
                  ? '#7F1D1D'
                  : archetype === 'guardian'
                    ? '#0E7490'
                    : archetype === 'arcane'
                      ? isHeal
                        ? '#065F46'
                        : '#3B0764'
                      : '#450A0A'
            }
            stopOpacity="0.68"
          />
          <stop offset="100%" stopColor="#04050B" stopOpacity="1" />
        </radialGradient>

        <linearGradient id={`steel-${uid}`} x1="0" y1="0" x2="120" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="45%" stopColor="#475569" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>

        <linearGradient id={`crimson-${uid}`} x1="60" y1="8" x2="60" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCA5A5" />
          <stop offset="35%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#450A0A" />
        </linearGradient>

        <linearGradient id={`gold-${uid}`} x1="20" y1="10" x2="100" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="48%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>

        <linearGradient id={`sheen-${uid}`} x1="0" y1="0" x2="120" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.2" />
          <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.14" />
        </linearGradient>
      </defs>

      {/* Painted Scene Backdrop + Layered Jagged Fortress Silhouettes */}
      <rect width="120" height="96" fill={`url(#sky-${uid})`} />
      <polygon
        points="0,96 0,66 16,52 28,62 44,40 58,56 76,38 92,58 106,46 120,60 120,96"
        fill="#090712"
        fillOpacity="0.92"
      />
      <polygon points="0,96 0,76 26,64 52,78 82,62 120,76 120,96" fill="#040409" />

      {archetype === 'knight' && (
        <>
          {/* Fiery Red/Orange Burst Polygons + Dark Eclipse */}
          <polygon points="60,40 10,8 26,4" fill="#F97316" fillOpacity="0.34" />
          <polygon points="60,40 110,8 94,4" fill="#EF4444" fillOpacity="0.36" />
          <polygon points="60,40 0,44 4,30" fill="#F59E0B" fillOpacity="0.26" />
          <polygon points="60,40 120,44 116,30" fill="#EF4444" fillOpacity="0.26" />
          <circle cx="60" cy="36" r="26" fill="#7F1D1D" fillOpacity="0.58" />
          <circle cx="60" cy="36" r="22" fill="#090612" />
          <path
            d="M60 12A24 24 0 1 0 60 60A24 24 0 1 0 60 12ZM60 15.5A20.5 20.5 0 1 1 60 56.5A20.5 20.5 0 1 1 60 15.5Z"
            fill="#F97316"
            fillOpacity="0.88"
          />

          {/* Flowing Crimson Plumes */}
          <path d="M16 92C14 68 30 56 20 32C32 42 36 58 32 76L44 92H16Z" fill="#B91C1C" fillOpacity="0.65" />
          <path d="M104 92C106 68 90 56 100 32C88 42 84 58 88 76L76 92H104Z" fill="#991B1B" fillOpacity="0.65" />

          {/* Crimson Crest Plume behind Helm */}
          <path d="M60 11C69 3 92 6 101 23C87 18 76 22 68 30L60 24Z" fill={`url(#crimson-${uid})`} />
          <path d="M65 13C74 10 88 13 94 20C84 18 75 20 69 24Z" fill="#FCA5A5" fillOpacity="0.72" />

          {/* Heavy Spiked Pauldrons & Obsidian Chestplate */}
          <polygon points="18,68 42,50 48,88 20,94" fill="#181224" stroke="#94A3B8" strokeWidth="1" />
          <polygon points="102,68 78,50 72,88 100,94" fill="#110D1B" stroke="#64748B" strokeWidth="1" />
          <polygon points="22,66 41,52 38,62 24,72" fill="#EF4444" fillOpacity="0.75" />
          <polygon points="98,66 79,52 82,62 96,72" fill="#B91C1C" fillOpacity="0.75" />
          <polygon points="36,54 60,44 84,54 78,94 42,94" fill="#0E0B18" stroke="#CBD5E1" strokeWidth="1.1" />
          <polygon points="44,58 60,50 76,58 60,82" fill="#1E1530" />

          {/* Horned Knight Helm */}
          <polygon points="46,24 38,10 49,18" fill="#CBD5E1" />
          <polygon points="74,24 82,10 71,18" fill="#94A3B8" />
          <polygon points="60,12 73,24 70,46 60,52 50,46 47,24" fill="#1E182D" stroke="#E2E8F0" strokeWidth="1.1" />
          <polygon points="60,12 73,24 70,46 60,52" fill="#0B0814" fillOpacity="0.65" />
          {/* Visor Slit + Glowing Crimson Eyes */}
          <polygon points="49,31 59,34 59,37 50,35" fill="#EF4444" />
          <polygon points="71,31 61,34 61,37 70,35" fill="#EF4444" />
          <polygon points="51,32 57,34 52,34.5" fill="#FEF2F2" />
          <polygon points="69,32 63,34 68,34.5" fill="#FEF2F2" />

          {/* Layered Blood-Red & Silver Great-Sword */}
          <polygon points="60,36 65,46 63.5,95 56.5,95 55,46" fill={`url(#steel-${uid})`} />
          <polygon points="60,36 65,46 63.5,95 60,95" fill="#EF4444" fillOpacity="0.62" />
          <polygon points="40,51 80,51 74,56 46,56" fill={`url(#gold-${uid})`} />
          <polygon points="60,48 64,53.5 60,59 56,53.5" fill="#EF4444" stroke="#FEF2F2" strokeWidth="0.9" />

          {/* Solid Floating Embers */}
          <polygon points="22,22 25,18 28,22 25,26" fill="#FDE68A" />
          <polygon points="96,38 99,34 102,38 99,42" fill="#F97316" />
          <polygon points="30,48 32,45 34,48 32,51" fill="#FCA5A5" />
          <polygon points="88,62 90,59 92,62 90,65" fill="#FDE68A" />
        </>
      )}

      {archetype === 'hound' && (
        <>
          {/* Fiery Radial Burst & Solid Molten Ring */}
          <polygon points="60,46 6,12 24,6" fill="#F97316" fillOpacity="0.34" />
          <polygon points="60,46 114,12 96,6" fill="#EF4444" fillOpacity="0.34" />
          <polygon points="60,46 4,78 16,88" fill="#F59E0B" fillOpacity="0.25" />
          <polygon points="60,46 116,78 104,88" fill="#EF4444" fillOpacity="0.25" />
          <path
            d="M60 12A34 34 0 1 0 60 80A34 34 0 1 0 60 12ZM60 17A29 29 0 1 1 60 75A29 29 0 1 1 60 17Z"
            fill="#F97316"
            fillOpacity="0.52"
          />

          {/* Flame Mane */}
          <path d="M16 42L28 16L42 26L60 10L78 26L92 16L104 42L90 66L60 88L30 66L16 42Z" fill="#991B1B" />
          {/* Armored Hound Skull + Ears */}
          <path
            d="M24 24L44 10L53 28H67L76 10L96 24L84 60L60 86L36 60L24 24Z"
            fill="#14080E"
            stroke="#FDBA74"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon points="44,10 53,28 40,30" fill="#B91C1C" />
          <polygon points="76,10 67,28 80,30" fill="#991B1B" />
          <polygon points="50,32 60,26 70,32 64,56 56,56" fill="#2A0B14" stroke="#F97316" strokeWidth="1" />
          {/* Molten Eyes */}
          <polygon points="36,39 53,45 41,51" fill="#F97316" />
          <polygon points="84,39 67,45 79,51" fill="#F97316" />
          <polygon points="40,42 49,45 43,47" fill="#FEF3C7" />
          <polygon points="80,42 71,45 77,47" fill="#FEF3C7" />
          {/* Solid Razor Fangs */}
          <polygon points="43,60 48,76 54,62 60,80 66,62 72,76 77,60 69,66 60,64 51,66" fill="#F8FAFC" />
          <polygon points="16,22 19,19 22,22 19,25" fill="#FDE68A" />
          <polygon points="100,26 103,23 106,26 103,29" fill="#FCA5A5" />
        </>
      )}

      {archetype === 'shadow' && (
        <>
          {/* Blackened Sun Halo + Solid Violet-Crimson Smoke Plumes */}
          <circle cx="60" cy="40" r="30" fill="#581C87" fillOpacity="0.48" />
          <circle cx="60" cy="40" r="23" fill="#030207" />
          <path
            d="M60 11A29 29 0 1 0 60 69A29 29 0 1 0 60 11ZM60 15.5A24.5 24.5 0 1 1 60 64.5A24.5 24.5 0 1 1 60 15.5Z"
            fill="#A855F7"
            fillOpacity="0.88"
          />

          {/* Swirling Dark Shadow Smoke Ribbons */}
          <path d="M10 92C8 60 28 50 14 20C28 32 34 52 28 74L42 92H10Z" fill="#4C1D95" fillOpacity="0.8" />
          <path d="M110 92C112 60 92 50 106 20C92 32 86 52 92 74L78 92H110Z" fill="#6D28D9" fillOpacity="0.8" />

          {/* Solid Crimson & Violet Lightning Bolts */}
          <polygon points="12,12 31,24 23,31 37,44 16,33 25,25" fill="#EF4444" />
          <polygon points="108,12 89,24 97,31 83,44 104,33 95,25" fill="#C4B5FD" />

          {/* Jagged Obsidian Shadow Dragon / Wolf Silhouette */}
          <polygon points="22,92 34,54 16,22 42,32 60,12 78,32 104,22 86,54 98,92" fill="#070511" stroke="#A78BFA" strokeWidth="1.2" />
          {/* Serrated Dragon-Wolf Horns & Jaw Crest */}
          <polygon points="36,30 20,7 45,21" fill="#3B0764" stroke="#DDD6FE" strokeWidth="0.9" />
          <polygon points="84,30 100,7 75,21" fill="#3B0764" stroke="#DDD6FE" strokeWidth="0.9" />
          <polygon points="40,34 60,22 80,34 74,66 60,82 46,66" fill="#020105" stroke="#7C3AED" strokeWidth="1.1" />
          {/* Hollow Violet Glowing Eyes */}
          <polygon points="44,41 57,46 46,51" fill="#C084FC" />
          <polygon points="76,41 63,46 74,51" fill="#C084FC" />
          <polygon points="47,44 54,46 48,48" fill="#030208" />
          <polygon points="73,44 66,46 72,48" fill="#030208" />
          {/* Jagged Obsidian Fangs + Crimson Heart Core */}
          <polygon points="48,66 52,75 56,67 60,78 64,67 68,75 72,66" fill="#E9D5FF" />
          <polygon points="60,52 65,59 60,66 55,59" fill="#EF4444" stroke="#E9D5FF" strokeWidth="0.9" />
        </>
      )}

      {archetype === 'guardian' && (
        <>
          {/* Solid Cyan Sunburst & Monoliths */}
          <polygon points="60,46 8,8 26,6" fill="#06B6D4" fillOpacity="0.28" />
          <polygon points="60,46 112,8 94,6" fill="#06B6D4" fillOpacity="0.28" />
          <polygon points="8,92 22,26 36,92" fill="#0E7490" fillOpacity="0.58" />
          <polygon points="112,92 98,26 84,92" fill="#0E7490" fillOpacity="0.58" />

          {/* Silhouetted Steel/Cyan Shield Guardian Helm & Armored Pauldrons Behind Shield */}
          <polygon points="18,64 38,44 46,84 22,92" fill="#1E293B" stroke="#67E8F9" strokeWidth="1" />
          <polygon points="102,64 82,44 74,84 98,92" fill="#0F172A" stroke="#67E8F9" strokeWidth="1" />
          <polygon points="60,4 72,15 69,34 51,34 48,15" fill={`url(#steel-${uid})`} stroke="#A5F3FC" strokeWidth="1" />
          <polygon points="52,18 68,18 66,22 54,22" fill="#67E8F9" />

          {/* Winged Embossed Heater Shield */}
          <polygon points="24,42 4,24 12,58 29,65" fill="#1E293B" stroke="#67E8F9" strokeWidth="1.2" />
          <polygon points="96,42 116,24 108,58 91,65" fill="#0F172A" stroke="#67E8F9" strokeWidth="1.2" />
          <path
            d="M60 22C47 28 34 29 25 26L28 57C31 74 43 85 60 92C77 85 89 74 92 57L95 26C86 29 73 28 60 22Z"
            fill="#07192D"
            stroke="#67E8F9"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M60 29C50 34 39 34.5 32 32.5L34 56C36.5 69 47 78 60 83C73 78 83.5 69 86 56L88 32.5C81 34.5 70 34 60 29Z"
            fill="#0891B2"
            fillOpacity="0.48"
            stroke="#E0F2FE"
            strokeWidth="1"
          />
          {/* Glowing Cyan Rune Core */}
          <polygon points="60,37 72,56 60,75 48,56" fill="#67E8F9" />
          <polygon points="60,37 72,56 60,56" fill="#ECFEFF" />
        </>
      )}

      {archetype === 'arcane' && (
        <>
          {/* Swirling Solid Arcane Runic Rings (ZERO strokeDasharray) */}
          <path
            d="M60 10A38 38 0 1 0 60 86A38 38 0 1 0 60 10ZM60 14.5A33.5 33.5 0 1 1 60 81.5A33.5 33.5 0 1 1 60 14.5Z"
            fill={isHeal ? '#10B981' : '#8B5CF6'}
            fillOpacity="0.45"
          />
          <path
            d="M16 74C22 44 42 26 78 20C52 34 34 50 26 78Z"
            fill={isHeal ? '#34D399' : '#A855F7'}
            fillOpacity="0.52"
          />
          <path
            d="M104 74C98 44 78 26 42 20C68 34 86 50 94 78Z"
            fill="#06B6D4"
            fillOpacity="0.46"
          />

          {/* Hooded Arcane Mage Silhouette */}
          <polygon points="60,8 84,32 94,94 26,94 36,32" fill="#0B071A" stroke={isHeal ? '#6EE7B7' : '#C4B5FD'} strokeWidth="1.2" />
          <polygon points="44,32 60,18 76,32 70,58 50,58" fill="#04020B" />
          {/* Arcane Eye Sigil Above Cowl */}
          <path
            d="M44 36C49 29 54 27 60 27C66 27 71 29 76 36C71 43 66 45 60 45C54 45 49 43 44 36Z"
            fill="#2E1065"
            stroke="#DDD6FE"
            strokeWidth="1.1"
          />
          <circle cx="60" cy="36" r="4.8" fill={isHeal ? '#10B981' : '#8B5CF6'} />
          <polygon points="60,31.5 62.4,36 60,40.5 57.6,36" fill="#F8FAFC" />

          {/* Radiant Violet / Emerald Energy Orb Held by Mage */}
          <circle cx="60" cy="67" r="14" fill={isHeal ? '#059669' : '#6D28D9'} stroke={isHeal ? '#A7F3D0' : '#E9D5FF'} strokeWidth="1.3" />
          <polygon points="60,55 69,67 60,79 51,67" fill={isHeal ? '#6EE7B7' : '#C4B5FD'} />
          <polygon points="60,60 65,67 60,74 55,67" fill="#FFFFFF" />
          {/* Floating Solid Rune Diamonds */}
          <polygon points="22,34 26,38 22,42 18,38" fill="#67E8F9" />
          <polygon points="98,34 102,38 98,42 94,38" fill="#C4B5FD" />
        </>
      )}

      {archetype === 'reaver' && (
        <>
          {/* Twin Forged Curved Blades + Crimson Slash Arcs */}
          <circle cx="60" cy="48" r="28" fill="#7F1D1D" fillOpacity="0.55" />
          <path
            d="M60 18A30 30 0 1 0 60 78A30 30 0 1 0 60 18ZM60 22A26 26 0 1 1 60 74A26 26 0 1 1 60 22Z"
            fill="#F59E0B"
            fillOpacity="0.65"
          />
          <polygon points="18,14 36,16 86,66 74,78 24,28" fill={`url(#gold-${uid})`} stroke="#FFFBEB" strokeWidth="1" />
          <polygon points="102,14 84,16 34,66 46,78 96,28" fill={`url(#crimson-${uid})`} stroke="#FEF2F2" strokeWidth="1" />
          <polygon points="60,30 69,48 60,66 51,48" fill="#EF4444" stroke="#FEF3C7" strokeWidth="1.2" />
          <polygon points="60,36 65,48 60,48" fill="#FEF3C7" />
        </>
      )}

      {/* Glossy Diagonal Card Foil Sheen Polygon */}
      <polygon points="0,32 76,0 104,8 12,62" fill="#FFFFFF" fillOpacity="0.1" />
      <rect width="120" height="96" fill={`url(#sheen-${uid})`} />
    </svg>
  );
};
