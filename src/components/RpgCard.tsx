import React, { useEffect, useRef } from 'react';
import { attachHoloCard, type HoloCard } from '@kongyo2/cards-css';
import type { CardFoilId, CardRarity, CardSpecial } from '../gameState';
import { CardArchetypeArt, CardRarityGem, SpecialIcon } from '../icons';

export interface RpgCardProps {
  name: string;
  rarity: CardRarity;
  atk: number;
  def: number;
  special: CardSpecial;
  penaltyTag?: string;
  foil?: CardFoilId;
  size?: 'hand' | 'projection' | 'hero';
  selected?: boolean;
  drained?: boolean;
  className?: string;
}

type CardTypeIdentity = 'strike' | 'guard' | 'channel';

function resolveCardType(special: CardSpecial): CardTypeIdentity {
  if (special === 'Pierce' || special === 'Double Attack') return 'strike';
  if (special === 'Shield') return 'guard';
  return 'channel';
}

const RARITY_THEME: Record<
  CardRarity,
  {
    metalTop: string;
    metalMid: string;
    metalBot: string;
    rimTop: string;
    rimBottom: string;
    accentHex: string;
    plateBg: string;
    textAccent: string;
    haloBg: string;
  }
> = {
  COMMON: {
    metalTop: '#94A3B8',
    metalMid: '#475569',
    metalBot: '#0F172A',
    rimTop: 'rgba(203, 213, 225, 0.72)',
    rimBottom: 'rgba(30, 41, 59, 0.96)',
    accentHex: '#94A3B8',
    plateBg: 'linear-gradient(180deg, #1E293B 0%, #090D16 100%)',
    textAccent: 'text-[#E2E8F0]',
    haloBg: 'linear-gradient(180deg, #CBD5E1 0%, #64748B 55%, #1E293B 100%)',
  },
  RARE: {
    metalTop: '#E0F2FE',
    metalMid: '#06B6D4',
    metalBot: '#082F49',
    rimTop: 'rgba(165, 243, 252, 0.94)',
    rimBottom: 'rgba(12, 74, 110, 0.96)',
    accentHex: '#06B6D4',
    plateBg: 'linear-gradient(180deg, #092B44 0%, #040D19 100%)',
    textAccent: 'text-[#67E8F9]',
    haloBg: 'linear-gradient(180deg, #A5F3FC 0%, #06B6D4 55%, #0369A1 100%)',
  },
  EPIC: {
    metalTop: '#E9D5FF',
    metalMid: '#8B5CF6',
    metalBot: '#2E1065',
    rimTop: 'rgba(221, 214, 254, 0.92)',
    rimBottom: 'rgba(76, 29, 149, 0.96)',
    accentHex: '#A855F7',
    plateBg: 'linear-gradient(180deg, #271054 0%, #090517 100%)',
    textAccent: 'text-[#DDD6FE]',
    haloBg: 'linear-gradient(180deg, #DDD6FE 0%, #8B5CF6 55%, #4338CA 100%)',
  },
  LEGENDARY: {
    metalTop: '#FEF3C7',
    metalMid: '#F59E0B',
    metalBot: '#78350F',
    rimTop: 'rgba(254, 243, 199, 0.98)',
    rimBottom: 'rgba(146, 64, 14, 0.98)',
    accentHex: '#F59E0B',
    plateBg: 'linear-gradient(180deg, #451A03 0%, #140802 100%)',
    textAccent: 'text-[#FDE68A]',
    haloBg: 'linear-gradient(180deg, #FEF3C7 0%, #F59E0B 52%, #B45309 100%)',
  },
  SHADOW: {
    metalTop: '#94A3B8',
    metalMid: '#31175B',
    metalBot: '#080410',
    rimTop: 'rgba(203, 213, 225, 0.78)',
    rimBottom: 'rgba(153, 27, 27, 0.92)',
    accentHex: '#8B5CF6',
    plateBg: 'linear-gradient(180deg, #1E0D3B 0%, #06030C 100%)',
    textAccent: 'text-[#E9D5FF]',
    haloBg: 'linear-gradient(180deg, #A855F7 0%, #6D28D9 46%, #EF4444 100%)',
  },
};

function getMicroSpecialTag(special: CardSpecial): string {
  switch (special) {
    case 'Double Attack':
      return '+2 ATK';
    case 'Pierce':
      return 'PIERCE';
    case 'Shield':
      return 'SHIELD';
    case 'Drain':
      return 'DRAIN';
    case 'Heal':
      return 'HEAL';
    case 'Steal':
      return 'STEAL';
  }
}

export const RpgCard: React.FC<RpgCardProps> = ({
  name,
  rarity,
  atk,
  def,
  special,
  penaltyTag,
  foil = 'none',
  size = 'hero',
  selected = false,
  drained = false,
  className = '',
}) => {
  const holoRootRef = useRef<HTMLDivElement | null>(null);
  const holoControllerRef = useRef<HoloCard | null>(null);

  useEffect(() => {
    const el = holoRootRef.current;
    if (!el) return;
    const controller = attachHoloCard(el, {
      effect: foil,
      interactive: true,
      activateOnClick: false,
      gyroscope: false,
      showcase: false,
      physics: {
        maxTilt: size === 'hero' ? 11 : 8,
        glareRange: 0.9,
        parallax: 0.7,
      },
      visual: {
        glareOpacity: 0.22,
        shineOpacity: foil === 'none' ? 0 : 0.34,
      },
    });
    holoControllerRef.current = controller;
    return () => {
      controller.destroy();
      holoControllerRef.current = null;
    };
  }, [size]);

  useEffect(() => {
    const controller = holoControllerRef.current;
    if (!controller) return;
    controller.setEffect(foil);
    controller.setVisual({
      glareOpacity: 0.22,
      shineOpacity: foil === 'none' ? 0 : 0.34,
    });
  }, [foil]);

  const theme = RARITY_THEME[rarity];
  const cardType = resolveCardType(special);
  const isShadow = rarity === 'SHADOW';
  const isLegendary = rarity === 'LEGENDARY';
  const microTag = getMicroSpecialTag(special);
  const shortName = name.split(',')[0] ?? name;

  const isHand = size === 'hand';
  const isProjection = size === 'projection';
  const isHero = size === 'hero';

  const outerSizeClass = isHand
    ? 'w-[92px] h-[132px]'
    : isProjection
      ? 'w-[88px] h-[120px]'
      : 'w-[224px] h-[308px]';

  const selectedStateClass = isHand
    ? selected
      ? '-translate-y-[24px] scale-[1.12] z-30'
      : 'opacity-98 hover:opacity-100'
    : '';

  const showHalo = (isHand && selected) || (isHero && isLegendary);
  const castOffsetClass = isHero
    ? 'translate-x-[6px] translate-y-[8px]'
    : isHand && selected
      ? 'translate-x-[7px] translate-y-[12px]'
      : 'translate-x-[4px] translate-y-[5px]';

  return (
    <div
      className={`relative ${outerSizeClass} transition-transform duration-150 ${selectedStateClass} ${
        drained ? 'grayscale opacity-75' : ''
      } ${className}`}
    >
      {/* a) Solid Cast Shadow Polygon Offset Down-Right Onto Board Beneath Card */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rpg-chamfer-sm bg-[#020206]/90 ${castOffsetClass}`}
      />

      {/* Solid Rarity Halo Behind Selected Hand Card or Hero Legendary */}
      {showHalo && (
        <div
          aria-hidden="true"
          className="animate-rarity-halo pointer-events-none absolute -inset-[4px] rpg-chamfer-sm"
          style={{ background: theme.haloBg }}
        />
      )}

      {/* @kongyo2/cards-css Holo Shell: Standard pointer tilt/glare ('none') + Store-Locked Foils */}
      <div
        ref={holoRootRef}
        className="holo-card rpg-holo-shell w-full h-full"
        data-effect={foil}
      >
        <div className="holo-card__translater w-full h-full">
          <div className="holo-card__rotator w-full h-full">
            <div className="holo-card__front rpg-chamfer-sm w-full h-full overflow-hidden">
              <div className="holo-card__content w-full h-full">
                {/* b) Outer Physical Forged Metallic Frame Colored by Rarity */}
                <div
                  className="rpg-chamfer-sm relative w-full h-full p-[3px]"
                  style={{
                    background: `linear-gradient(140deg, ${theme.metalTop} 0%, ${theme.metalMid} 48%, ${theme.metalBot} 100%)`,
                    borderTop: '1.5px solid rgba(230, 245, 255, 0.85)',
                    borderLeft: `1.5px solid ${theme.rimTop}`,
                    borderBottom: `2px solid ${theme.rimBottom}`,
                    borderRight: `1.5px solid ${theme.rimBottom}`,
                  }}
                >
                  {/* Dark Recessed Metallic Groove + Obsidian Card Body */}
                  <div
                    className="rpg-chamfer-sm relative w-full h-full flex flex-col justify-between overflow-hidden p-[3px] border border-[#03040A]"
                    style={{
                      background: isShadow
                        ? 'radial-gradient(circle at 50% 38%, rgba(124,58,237,0.48), rgba(6,4,14,0.99) 76%)'
                        : `radial-gradient(circle at 50% 36%, ${theme.accentHex}38, rgba(7,9,18,0.99) 78%)`,
                    }}
                  >
                    {/* Ornate Filigree Corner Ornaments, Inner AO Polygons, Diagonal Gloss & Shadow Shards */}
                    <svg
                      viewBox="0 0 100 144"
                      preserveAspectRatio="none"
                      fill="none"
                      className="pointer-events-none absolute inset-0 w-full h-full z-20"
                      aria-hidden="true"
                    >
                      {/* Inner Ambient Occlusion Crease Around Frame Edges */}
                      <polygon points="0,0 100,0 96,4 4,4" fill="#020307" fillOpacity="0.65" />
                      <polygon points="0,0 4,4 4,140 0,144" fill="#020307" fillOpacity="0.55" />
                      {/* Sharp Diagonal Specular Gloss Polygon Across Card Body */}
                      <polygon points="0,0 64,0 18,74 0,86" fill="#E6F5FF" fillOpacity="0.08" />

                      {/* Ornate Filigree Corners (Cast AO Shadow + Solid Metal + Top-Left Specular) */}
                      <polygon points="1,1 13,1 8,4 5,4 4,9 1,13" fill="#020206" fillOpacity="0.7" />
                      <polygon points="0,0 12,0 7,3.5 4,3.5 3.5,8 0,12" fill={theme.metalTop} fillOpacity="0.96" />
                      <polygon points="4,4 10,4 7,7 4,10" fill={theme.accentHex} fillOpacity="0.88" />
                      <polygon points="100,0 88,0 93,3.5 96,3.5 96.5,8 100,12" fill={theme.metalMid} fillOpacity="0.95" />
                      <polygon points="96,4 90,4 93,7 96,10" fill={theme.metalTop} fillOpacity="0.72" />
                      <polygon points="0,144 12,144 7,140.5 4,140.5 3.5,136 0,132" fill={theme.metalMid} fillOpacity="0.95" />
                      <polygon points="4,140 10,140 7,137 4,134" fill={theme.metalTop} fillOpacity="0.7" />
                      <polygon points="100,144 88,144 93,140.5 96,140.5 96.5,136 100,132" fill={theme.metalBot} fillOpacity="0.98" />
                      <polygon points="96,140 90,140 93,137 96,134" fill={theme.accentHex} fillOpacity="0.75" />

                      {/* Type-Specific Embossed Side Motifs */}
                      {cardType === 'strike' && (
                        <>
                          <polygon points="0,54 5,48 5,68 0,62" fill="#F97316" />
                          <polygon points="100,54 95,48 95,68 100,62" fill="#DC2626" />
                        </>
                      )}
                      {cardType === 'guard' && (
                        <>
                          <polygon points="0,46 6,52 6,72 0,78" fill="#67E8F9" />
                          <polygon points="100,46 94,52 94,72 100,78" fill="#0284C7" />
                        </>
                      )}
                      {cardType === 'channel' && (
                        <>
                          <polygon points="0,56 5,51 5,67 0,62" fill="#C4B5FD" />
                          <polygon points="100,56 95,51 95,67 100,62" fill="#8B5CF6" />
                        </>
                      )}

                      {/* Shadow Card: Jagged Obsidian & Cracked Bone Edge Shards */}
                      {isShadow && (
                        <>
                          <polygon points="0,34 8,40 3,48 11,54 0,60" fill="#CBD5E1" fillOpacity="0.76" />
                          <polygon points="100,36 92,43 97,50 89,58 100,64" fill="#A78BFA" fillOpacity="0.68" />
                          <polygon points="0,78 9,85 2,92 0,98" fill="#EF4444" fillOpacity="0.76" />
                          <polygon points="100,78 91,85 98,92 100,98" fill="#7C3AED" fillOpacity="0.76" />
                        </>
                      )}
                    </svg>

                    {/* 1) TOP NAMEPLATE RIBBON + RARITY GEM */}
                    <div
                      className={`relative z-10 w-full flex items-center justify-between gap-1 border border-white/25 ${
                        isHand
                          ? 'h-[19px] pl-2.5 pr-1'
                          : isProjection
                            ? 'h-[17px] pl-2 pr-1'
                            : 'h-[32px] pl-4 pr-2.5'
                      }`}
                      style={{ background: theme.plateBg }}
                    >
                      <span
                        className={`rpg-engraved-title font-black uppercase tracking-tight text-[#FFFFFF] truncate flex-1 text-left ${
                          isHand ? 'text-[7.5px]' : isProjection ? 'text-[7px]' : 'text-[12.5px]'
                        }`}
                      >
                        {isHero ? name : shortName}
                      </span>
                      <CardRarityGem
                        rarity={rarity}
                        className={`shrink-0 ${isHand ? 'w-3.5 h-3.5' : isProjection ? 'w-3 h-3' : 'w-5 h-5'}`}
                      />
                    </div>

                    {/* 2) RECESSED ART WINDOW (TOP ~55% OF CARD) */}
                    <div
                      className={`relative z-10 w-full my-[2px] border-2 border-[#020308] outline outline-1 outline-white/20 overflow-hidden flex items-center justify-center bg-[#04050B] ${
                        isHand ? 'h-[66px]' : isProjection ? 'h-[58px]' : 'h-[164px]'
                      }`}
                    >
                      <CardArchetypeArt
                        name={name}
                        special={special}
                        rarity={rarity}
                        className="w-full h-full"
                      />

                      {/* Solid Crimson Wax-Seal Banner for Shadow Penalty */}
                      {penaltyTag && (
                        <div
                          className={`absolute top-0.5 right-0.5 z-20 flex items-center gap-0.5 rpg-chamfer-sm bg-gradient-to-b from-[#DC2626] via-[#991B1B] to-[#450A0A] border border-[#FECACA] font-mono font-black text-[#FFF1F2] leading-none whitespace-nowrap ${
                            isHand
                              ? 'px-1 py-[2px] text-[5.3px]'
                              : isProjection
                                ? 'px-1 py-[1.5px] text-[5px]'
                                : 'px-2.5 py-1 text-[9px]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`inline-block rounded-full bg-[#FCA5A5] ${
                              isHero ? 'w-2 h-2' : 'w-1 h-1'
                            }`}
                          />
                          {penaltyTag}
                        </div>
                      )}

                      {/* Inner Recessed Frame Shadow Lip */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-gradient-to-t from-[#03040A]/95 to-transparent"
                      />
                    </div>

                    {/* 3) BOTTOM STAT BLOCK: FACETED RUBY ATK + ABILITY MEDALLION + FACETED SAPPHIRE DEF */}
                    <div className="relative z-10 w-full flex items-end justify-between gap-0.5 pt-[1px]">
                      {/* Bottom-Left Solid Faceted Ruby Hexagonal ATK Gem (with Cast Shadow & Facet Specular) */}
                      <div
                        className={`relative shrink-0 flex flex-col items-center justify-center leading-none ${
                          isHand ? 'w-[26px] h-[30px]' : isProjection ? 'w-[24px] h-[28px]' : 'w-[54px] h-[60px]'
                        }`}
                        title={`ATK ${atk}`}
                      >
                        <svg viewBox="0 0 40 44" fill="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
                          <polygon points="22,3 39,12 39,36 22,44 4,36 4,12" fill="#020206" fillOpacity="0.88" />
                          <polygon points="20,1 38,10 38,34 20,43 2,34 2,10" fill="#1E100C" stroke="#FDE68A" strokeWidth="2.2" />
                          <polygon points="20,4 35,12 35,32 20,40 5,32 5,12" fill="#991B1B" />
                          <polygon points="20,4 35,12 20,20 5,12" fill="#F87171" />
                          <polygon points="20,4 28,9 15,15 5,12" fill="#FFF1F2" fillOpacity="0.45" />
                          <polygon points="5,12 20,20 20,40 5,32" fill="#DC2626" />
                          <polygon points="35,12 35,32 20,40 20,20" fill="#7F1D1D" />
                        </svg>
                        <span
                          className={`relative z-10 font-mono font-black text-[#FEF3C7] tracking-tighter ${
                            isHand ? 'text-[4.8px]' : isProjection ? 'text-[4.5px]' : 'text-[8.5px]'
                          }`}
                        >
                          ATK
                        </span>
                        <span
                          className={`relative z-10 font-mono font-black text-[#FFFFFF] tabular-nums leading-none ${
                            isHand ? 'text-[14.5px]' : isProjection ? 'text-[13.5px]' : 'text-[27px]'
                          }`}
                          style={{ textShadow: '0 1.5px 2px #000000, 0 0 1px #000000' }}
                        >
                          {atk}
                        </span>
                      </div>

                      {/* Center Bottom Solid Dark Metallic Ability Plate + Circular Medallion */}
                      <div className="flex-1 min-w-0 flex flex-col items-center justify-end pb-[1px]">
                        <div
                          className={`rounded-full border-2 border-[#E6F5FF]/85 bg-gradient-to-b from-[#2A3552] to-[#05070E] flex items-center justify-center ${
                            isHand
                              ? 'w-[18px] h-[18px] -mt-3'
                              : isProjection
                                ? 'w-[17px] h-[17px] -mt-3'
                                : 'w-[36px] h-[36px] -mt-5'
                          }`}
                        >
                          <SpecialIcon
                            special={special}
                            className={isHand ? 'w-3.5 h-3.5' : isProjection ? 'w-3 h-3' : 'w-6 h-6'}
                          />
                        </div>
                        <div
                          className={`mt-[2px] w-full border-t border-l border-[#E6F5FF]/45 border-r border-b border-black/80 px-0.5 text-center ${
                            isHero ? 'py-1' : 'py-[2px]'
                          }`}
                          style={{ background: theme.plateBg }}
                        >
                          <span
                            className={`block font-mono font-black uppercase tracking-tight leading-none whitespace-nowrap ${theme.textAccent} ${
                              isHand ? 'text-[6px]' : isProjection ? 'text-[5.5px]' : 'text-[10.5px]'
                            }`}
                          >
                            {microTag}
                          </span>
                        </div>
                      </div>

                      {/* Bottom-Right Solid Faceted Sapphire Shield-Cut DEF Gem (with Cast Shadow & Specular) */}
                      <div
                        className={`relative shrink-0 flex flex-col items-center justify-center leading-none ${
                          isHand ? 'w-[26px] h-[30px]' : isProjection ? 'w-[24px] h-[28px]' : 'w-[54px] h-[60px]'
                        }`}
                        title={`DEF ${def}`}
                      >
                        <svg viewBox="0 0 40 44" fill="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
                          <path d="M22 4L39 10L37 30L22 44L7 30L5 10Z" fill="#020206" fillOpacity="0.88" />
                          <path
                            d="M20 2L37 8L35 28L20 42L5 28L3 8Z"
                            fill="#07192D"
                            stroke="#A5F3FC"
                            strokeWidth="2.2"
                            strokeLinejoin="round"
                          />
                          <polygon points="20,5 34,10 20,21 6,10" fill="#38BDF8" />
                          <polygon points="20,5 28,8 14,15 6,10" fill="#E6F5FF" fillOpacity="0.45" />
                          <polygon points="6,10 20,21 20,39 8,27" fill="#0284C7" />
                          <polygon points="34,10 32,27 20,39 20,21" fill="#0C4A6E" />
                        </svg>
                        <span
                          className={`relative z-10 font-mono font-black text-[#ECFEFF] tracking-tighter ${
                            isHand ? 'text-[4.8px]' : isProjection ? 'text-[4.5px]' : 'text-[8.5px]'
                          }`}
                        >
                          DEF
                        </span>
                        <span
                          className={`relative z-10 font-mono font-black text-[#FFFFFF] tabular-nums leading-none ${
                            isHand ? 'text-[14.5px]' : isProjection ? 'text-[13.5px]' : 'text-[27px]'
                          }`}
                          style={{ textShadow: '0 1.5px 2px #000000, 0 0 1px #000000' }}
                        >
                          {def}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="holo-card__shine" />
              <div className="holo-card__glare" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
