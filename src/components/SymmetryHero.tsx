import React, { useState } from 'react';
import { ArrowDown } from 'lucide-react';

export type PolarityMode = 'noir' | 'paper' | 'split';
export type TypeVoice = 'italic' | 'upright' | 'grotesque';

interface SymmetryHeroProps {
  polarity: PolarityMode;
  onChangePolarity: (p: PolarityMode) => void;
  typeVoice: TypeVoice;
  onChangeTypeVoice: (v: TypeVoice) => void;
  onTriggerGravity: () => void;
}

export const SymmetryHero: React.FC<SymmetryHeroProps> = ({
  polarity,
  onChangePolarity,
  typeVoice,
  onChangeTypeVoice,
  onTriggerGravity,
}) => {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [trackingDelta, setTrackingDelta] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const wordStyle =
    typeVoice === 'italic'
      ? 'font-serif-display italic font-light'
      : typeVoice === 'upright'
        ? 'font-serif-display font-semibold'
        : 'font-sans font-bold uppercase tracking-tight';

  const splitGap = Math.max(0.25, 0.8 + Math.abs(pointer.x) * 2.4 + trackingDelta);

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 py-8 border-b border-current/15 overflow-hidden select-none"
    >
      {/* Top Symmetrical Micro-Coordinates (NO navbar, NO header) */}
      <div className="relative z-10 grid grid-cols-3 items-center text-[11px] font-mono-tech tracking-widest uppercase">
        <div className="opacity-65">Parent House · 00</div>

        {/* Center Axis Polarity Toggle */}
        <div className="flex items-center justify-center gap-2">
          {(['noir', 'split', 'paper'] as PolarityMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              data-cursor="FLIP"
              onClick={() => onChangePolarity(mode)}
              className={`px-2 py-0.5 border transition-colors cursor-pointer ${
                polarity === mode
                  ? 'border-current opacity-100'
                  : 'border-current/25 opacity-60 hover:opacity-100'
              }`}
              style={
                polarity === mode
                  ? {
                      backgroundColor: polarity === 'paper' ? '#050505' : '#FFFFFF',
                      color: polarity === 'paper' ? '#FFFFFF' : '#050505',
                    }
                  : undefined
              }
            >
              {mode}
            </button>
          ))}
        </div>

        <div className="text-right opacity-65">StoreSync · ShopCast · CribWatch</div>
      </div>

      {/* Center Symmetrical Split Monument */}
      <div className="relative z-10 my-auto py-12 flex flex-col items-center justify-center text-center">
        {/* Top Wordmark Split Across Symmetry Axis */}
        <div
          className={`flex items-baseline justify-center leading-[0.88] text-[clamp(3.6rem,12vw,11rem)] transition-all duration-150 ${wordStyle}`}
          style={{
            letterSpacing: `${trackingDelta * 0.04}em`,
          }}
        >
          <span
            style={{
              transform: `translate3d(${-splitGap * 10}px, ${pointer.y * -6}px, 0)`,
              transition: 'transform 160ms ease-out',
            }}
          >
            PAPPA
          </span>
          <span
            style={{
              transform: `translate3d(${splitGap * 10}px, ${pointer.y * 6}px, 0)`,
              transition: 'transform 160ms ease-out',
            }}
          >
            TER
          </span>
        </div>

        {/* Central Rotating Monochrome Seal (Easter Egg trigger on double-click / G) */}
        <button
          type="button"
          data-cursor="GRAVITY"
          onClick={onTriggerGravity}
          title="Click for Typographic Gravity Physics"
          className="my-6 relative w-24 h-24 rounded-full border border-current/30 flex items-center justify-center hover:scale-110 transition-transform cursor-pointer group"
        >
          <svg
            viewBox="0 0 100 100"
            className="w-20 h-20 animate-spin-slow fill-current opacity-80"
            aria-hidden="true"
          >
            <defs>
              <path
                id="pappaterCircle"
                d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
              />
            </defs>
            <text fontSize="8.2" letterSpacing="2.4" className="font-mono-tech uppercase">
              <textPath href="#pappaterCircle">
                PAPPATER · SYMMETRY · SOLUTIONS ·
              </textPath>
            </text>
          </svg>
          <span className="absolute w-2.5 h-2.5 rounded-full bg-current group-hover:scale-150 transition-transform" />
        </button>

        {/* Vertical Mirrored Reflection */}
        <div
          aria-hidden="true"
          className={`flex items-baseline justify-center leading-[0.88] text-[clamp(3.6rem,12vw,11rem)] opacity-20 pointer-events-none ${wordStyle}`}
          style={{
            transform: `scaleY(-1) translate3d(0, ${pointer.y * 8}px, 0)`,
            letterSpacing: `${trackingDelta * 0.04}em`,
            transition: 'transform 160ms ease-out',
          }}
        >
          <span
            style={{
              transform: `translate3d(${-splitGap * 10}px, 0, 0)`,
            }}
          >
            PAPPA
          </span>
          <span
            style={{
              transform: `translate3d(${splitGap * 10}px, 0, 0)`,
            }}
          >
            TER
          </span>
        </div>

        {/* Interactive Font & Symmetry Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-[11px] font-mono-tech">
          <div className="flex items-center border border-current/25 p-0.5">
            {(
              [
                { id: 'italic', label: 'Serif Italic' },
                { id: 'upright', label: 'Serif Upright' },
                { id: 'grotesque', label: 'Grotesque' },
              ] as { id: TypeVoice; label: string }[]
            ).map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => onChangeTypeVoice(v.id)}
                className={`px-3 py-1 transition-colors cursor-pointer ${
                  typeVoice === v.id ? 'opacity-100 underline underline-offset-4' : 'opacity-50 hover:opacity-100'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 border border-current/25 px-3 py-1">
            <span className="opacity-65">AXIS SPREAD</span>
            <input
              type="range"
              min={-1}
              max={4}
              step={0.1}
              value={trackingDelta}
              onChange={(e) => setTrackingDelta(parseFloat(e.target.value))}
              className="w-20 accent-current cursor-pointer"
            />
          </label>
        </div>
      </div>

      {/* Bottom Symmetrical Anchors */}
      <div className="relative z-10 grid grid-cols-3 items-end text-xs">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech uppercase tracking-wider">
          <a
            href="#work-storesync"
            data-cursor="01"
            className="opacity-70 hover:opacity-100 hover:underline underline-offset-4 whitespace-nowrap"
          >
            01 / StoreSync
          </a>
          <span className="opacity-30 hidden sm:inline">·</span>
          <a
            href="#work-shopcast"
            data-cursor="02"
            className="opacity-70 hover:opacity-100 hover:underline underline-offset-4 whitespace-nowrap hidden sm:inline"
          >
            02 / ShopCast
          </a>
        </div>

        <div className="flex justify-center">
          <a
            href="#works"
            aria-label="Scroll to works"
            className="w-8 h-8 rounded-full border border-current/30 flex items-center justify-center hover:scale-110 transition-transform"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-right font-mono-tech uppercase tracking-wider">
          <a
            href="#work-cribwatch"
            data-cursor="03"
            className="opacity-70 hover:opacity-100 hover:underline underline-offset-4 whitespace-nowrap"
          >
            03 / CribWatch
          </a>
          <span className="opacity-30 hidden sm:inline">·</span>
          <a
            href="#work-pappater-lab"
            data-cursor="04"
            className="opacity-70 hover:opacity-100 hover:underline underline-offset-4 whitespace-nowrap hidden sm:inline"
          >
            04 / Open Lab
          </a>
        </div>
      </div>
    </section>
  );
};
