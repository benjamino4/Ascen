import React, { useEffect } from 'react';
import type { WindowTheme } from '../gameState';
import { CloseRuneIcon, LiquidDropletsSvg, SculptedCornerPlate } from '../icons';

const THEME_STYLES: Record<
  WindowTheme,
  {
    accent: string;
    secondary: string;
    rimTop: string;
    rimBottom: string;
    headerText: string;
    coreColor: string;
  }
> = {
  system: {
    accent: '#06B6D4',
    secondary: '#8B5CF6',
    rimTop: 'rgba(210, 240, 255, 0.55)',
    rimBottom: 'rgba(139, 92, 246, 0.5)',
    headerText: 'text-[#F8FAFC]',
    coreColor: 'bg-[#06B6D4]',
  },
  scenario: {
    accent: '#8B5CF6',
    secondary: '#06B6D4',
    rimTop: 'rgba(221, 214, 254, 0.6)',
    rimBottom: 'rgba(139, 92, 246, 0.58)',
    headerText: 'text-[#F8FAFC]',
    coreColor: 'bg-[#A78BFA]',
  },
  ascended: {
    accent: '#F59E0B',
    secondary: '#8B5CF6',
    rimTop: 'rgba(253, 230, 138, 0.66)',
    rimBottom: 'rgba(245, 158, 11, 0.5)',
    headerText: 'text-[#FDE68A]',
    coreColor: 'bg-[#F59E0B]',
  },
  danger: {
    accent: '#EF4444',
    secondary: '#8B5CF6',
    rimTop: 'rgba(254, 202, 202, 0.6)',
    rimBottom: 'rgba(239, 68, 68, 0.56)',
    headerText: 'text-[#F8FAFC]',
    coreColor: 'bg-[#EF4444]',
  },
};

interface SystemWindowProps {
  title: string;
  theme?: WindowTheme;
  onClose: () => void;
  backgroundSigil?: React.ReactNode;
  compactArena?: boolean;
  children: React.ReactNode;
}

export const SystemWindow: React.FC<SystemWindowProps> = ({
  title,
  theme = 'system',
  onClose,
  backgroundSigil,
  compactArena = false,
  children,
}) => {
  const palette = THEME_STYLES[theme];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className={`rpg-contain absolute inset-0 z-40 flex items-center justify-center bg-[#04060D]/88 ${
        compactArena ? 'p-1.5 pb-[60px]' : 'p-4 pb-[74px]'
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`relative w-full animate-window-enter ${compactArena ? 'h-full flex flex-col' : 'max-h-full'}`}>
        {/* Ornate metallic corner plates */}
        <SculptedCornerPlate position="tl" accent={palette.accent} />
        <SculptedCornerPlate position="tr" accent={palette.accent} />
        <SculptedCornerPlate position="bl" accent={palette.accent} />
        <SculptedCornerPlate position="br" accent={palette.accent} />

        {/* Specular liquid droplets resting along top bezel */}
        <LiquidDropletsSvg accent={palette.accent} />

        {/* Sculpted obsidian outer bezel (5px chassis) */}
        <div
          className={`rpg-sculpted-bezel rpg-chamfer rpg-chromatic-fringe p-[5px] relative w-full flex flex-col ${
            compactArena ? 'flex-1 min-h-0' : 'max-h-[calc(100dvh-100px)]'
          }`}
          style={{
            borderTop: `1.5px solid ${palette.rimTop}`,
            borderBottom: `1px solid ${palette.rimBottom}`,
            borderLeft: `1px solid ${palette.accent}50`,
            borderRight: `1px solid ${palette.accent}44`,
          }}
        >
          {/* Carved Header Bar */}
          <div className="shrink-0 px-3 py-1.5 flex items-center justify-between bg-gradient-to-b from-white/[0.07] to-transparent">
            <div className="flex items-center gap-2 min-w-0">
              <span aria-hidden="true" className={`w-2.5 h-2.5 rotate-45 shrink-0 ${palette.coreColor}`} />
              <span
                className={`font-mono text-[10.5px] font-black tracking-[0.16em] uppercase truncate ${palette.headerText}`}
              >
                {title}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close system window"
              className="w-7 h-7 -mr-1 flex items-center justify-center text-[#CBD5E1] hover:text-[#F8FAFC] active:scale-95 cursor-pointer"
            >
              <CloseRuneIcon className="w-5 h-5" />
            </button>
          </div>

          <div className="rpg-energy-divider mx-2 mb-0.5 shrink-0" aria-hidden="true" />

          {/* Pre-tinted Liquid-Glass Well (ZERO backdrop-filter / mix-blend-mode) */}
          <div
            className="rpg-recessed-well rpg-chamfer-sm relative flex-1 min-h-0 flex flex-col overflow-hidden"
            style={{
              borderTop: '1px solid rgba(210, 240, 255, 0.32)',
              borderLeft: '1px solid rgba(103, 232, 249, 0.28)',
              borderBottom: `1.5px solid ${palette.rimBottom}`,
              borderRight: '1.5px solid rgba(20, 12, 42, 0.92)',
              background: `radial-gradient(circle at 18% 12%, ${palette.accent}1C, transparent 52%), linear-gradient(172deg, rgba(12, 18, 36, 0.95) 0%, rgba(7, 10, 20, 0.96) 60%, rgba(5, 7, 15, 0.98) 100%)`,
            }}
          >
            {/* Glossy meniscus arc + 2 specular droplets */}
            <svg
              viewBox="0 0 240 44"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 w-44 h-9 z-10"
            >
              <path
                d="M8 22 C 20 8, 62 4, 130 4"
                stroke="rgba(210, 240, 255, 0.4)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="24" cy="11" r="1.4" fill="#FFFFFF" fillOpacity="0.85" />
              <circle cx="42" cy="7" r="1" fill="#67E8F9" fillOpacity="0.9" />
            </svg>

            {theme === 'system' && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 rpg-scanlines opacity-55 z-0" />
            )}

            {backgroundSigil && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-50 z-0"
              >
                {backgroundSigil}
              </div>
            )}

            {/* Window Body */}
            <div
              data-scrollable={compactArena ? undefined : 'true'}
              className={`relative z-10 flex-1 min-h-0 flex flex-col ${
                compactArena
                  ? 'p-1.5 gap-1 overflow-hidden'
                  : 'p-3.5 gap-3 overflow-y-auto overscroll-contain'
              }`}
            >
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
