import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Minus, Plus, RefreshCw } from 'lucide-react';
import { STUDIO_WORKS, StudioWork } from '../data/solutions';
import { TypeVoice } from './SymmetryHero';

interface WorkCurtainsProps {
  typeVoice: TypeVoice;
}

const WorkCurtainRow: React.FC<{
  work: StudioWork;
  typeVoice: TypeVoice;
  defaultOpen?: boolean;
}> = ({ work, typeVoice, defaultOpen = false }) => {
  const [expanded, setExpanded] = useState(defaultOpen);
  const [hovered, setHovered] = useState(false);
  const [imgTilt, setImgTilt] = useState({ x: 0, y: 0 });

  // StoreSync inline live simulation
  const [skuStock, setSkuStock] = useState(48);
  const [seq, setSeq] = useState(112);

  // ShopCast inline live simulation
  const [activeCue, setActiveCue] = useState(0);
  const cues = [
    { code: 'OBJECT 01', label: 'Monolith Canvas Coat', price: '$240' },
    { code: 'OBJECT 02', label: 'Sculpted Glass Vessel', price: '$115' },
    { code: 'OBJECT 03', label: 'Anodized Desk Prism', price: '$180' },
  ];

  // CribWatch inline live simulation
  const [cribState, setCribState] = useState<'quiet' | 'stirring' | 'alert'>('quiet');
  const [sensitivity, setSensitivity] = useState<'low' | 'balanced' | 'strict'>('balanced');
  const cribTelemetry = {
    quiet: {
      db: '31 dB',
      cadence: 'Steady',
      dispatch: 'Silent Watch',
      bars: [18, 22, 26, 20, 16, 20, 26, 22, 18],
    },
    stirring: {
      db: '46 dB',
      cadence: 'Light Shift',
      dispatch: sensitivity === 'strict' ? 'Soft Chime' : 'Logging Only',
      bars: [28, 44, 62, 48, 36, 48, 62, 44, 28],
    },
    alert: {
      db: '68 dB',
      cadence: 'Active Cry',
      dispatch: 'Caregiver Alert',
      bars: [54, 78, 94, 86, 70, 86, 94, 78, 54],
    },
  }[cribState];

  const titleVoice =
    typeVoice === 'italic'
      ? 'font-serif-display italic font-light'
      : typeVoice === 'upright'
        ? 'font-serif-display font-semibold'
        : 'font-sans font-bold uppercase tracking-tight';

  return (
    <article
      id={`work-${work.id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setImgTilt({ x: 0, y: 0 });
      }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setImgTilt({
          x: ((e.clientX - r.left) / r.width - 0.5) * 14,
          y: ((e.clientY - r.top) / r.height - 0.5) * 10,
        });
      }}
      className="relative border-b border-current/15 transition-colors duration-200"
    >
      {/* Symmetrical Trigger Header (NO modal — expands inline!) */}
      <button
        type="button"
        data-cursor={expanded ? 'CLOSE' : 'EXPAND'}
        aria-expanded={expanded}
        onClick={() => setExpanded((e) => !e)}
        className="w-full py-12 sm:py-16 px-6 sm:px-12 text-left cursor-pointer group relative overflow-hidden"
      >
        {/* Subtle monochrome hover artwork drifting across the symmetry axis */}
        <div
          className={`pointer-events-none hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 aspect-[4/3] overflow-hidden border border-current/25 transition-all duration-300 ${
            hovered && !expanded
              ? 'opacity-90 scale-100'
              : 'opacity-0 scale-90'
          }`}
          style={{
            transform: `translate3d(calc(-50% + ${imgTilt.x}px), calc(-50% + ${imgTilt.y}px), 0)`,
          }}
        >
          <img
            src={work.image}
            alt={work.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale contrast-125"
          />
        </div>

        {/* Symmetrical Split Row */}
        <div className="relative z-10 max-w-[1380px] mx-auto grid grid-cols-1 md:grid-cols-12 items-center gap-4">
          <div className="md:col-span-2 font-mono-tech text-xs opacity-60">
            {work.number} · {work.year}
          </div>

          {/* Split Title straddling center axis */}
          <div className="md:col-span-8 flex items-baseline justify-center gap-3 sm:gap-6 text-center">
            <span
              className={`text-[clamp(2.5rem,6.5vw,5.5rem)] leading-none transition-transform duration-300 ${titleVoice} ${
                hovered ? '-translate-x-3' : ''
              }`}
            >
              {work.leftWord}
            </span>
            <span className="font-mono-tech text-xs opacity-40">/</span>
            <span
              className={`text-[clamp(2.5rem,6.5vw,5.5rem)] leading-none transition-transform duration-300 ${titleVoice} ${
                hovered ? 'translate-x-3' : ''
              }`}
            >
              {work.rightWord}
            </span>
          </div>

          <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3 text-xs font-mono-tech">
            <span className="opacity-65 hidden sm:inline">{work.category}</span>
            <span className="w-8 h-8 rounded-full border border-current/30 flex items-center justify-center group-hover:scale-110 transition-transform">
              {expanded ? (
                <Minus className="w-3.5 h-3.5" />
              ) : (
                <Plus className="w-3.5 h-3.5" />
              )}
            </span>
          </div>
        </div>
      </button>

      {/* Inline Symmetrical Architectural Curtain (Replaces Modal Completely!) */}
      {expanded && (
        <div className="px-6 sm:px-12 pb-16 pt-4">
          <div className="max-w-[1320px] mx-auto border-t border-current/20 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Hemisphere: Narrative, Layers & GitHub */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-widest opacity-55 mb-2">
                  Thesis &amp; Mechanism
                </div>
                <p className="font-serif-display text-2xl sm:text-3xl leading-snug">
                  {work.tagline}
                </p>
                <p className="mt-4 text-sm opacity-75 leading-relaxed">
                  {work.thesis} {work.mechanism}
                </p>
              </div>

              <div className="border-t border-current/15 divide-y divide-current/15">
                {work.layers.map((layer) => (
                  <div
                    key={layer.index}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono-tech text-[11px] opacity-50">
                        {layer.index}
                      </span>
                      <div>
                        <div className="text-sm font-semibold">{layer.name}</div>
                        <div className="text-xs opacity-65 mt-0.5">
                          {layer.detail}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono-tech text-[11px] opacity-55 whitespace-nowrap shrink-0">
                      {layer.spec}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="font-mono-tech text-xs opacity-60">
                  {work.stack.join(' · ')}
                </div>
                <a
                  href={work.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="GITHUB"
                  className="px-4 py-2 border border-current text-xs font-mono-tech inline-flex items-center gap-2 hover:opacity-75 transition-opacity"
                >
                  <span>{work.repoSlug}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Hemisphere: Monochrome Plate + Live Interactive Mechanism */}
            <div className="lg:col-span-6 space-y-6">
              <div className="aspect-[16/10] overflow-hidden border border-current/20">
                <img
                  src={work.image}
                  alt={work.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale contrast-125"
                />
              </div>

              {/* StoreSync Live Symmetrical Sync Matrix */}
              {work.id === 'storesync' && (
                <div className="border border-current/25 p-5 space-y-4">
                  <div className="flex items-center justify-between font-mono-tech text-xs">
                    <span>LIVE SYMMETRICAL LEDGER</span>
                    <span className="opacity-65">SEQ #{seq}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {['WEB', 'CORE HUB', 'POS'].map((node) => (
                      <div key={node} className="border border-current/20 py-3 px-2">
                        <div className="font-mono-tech text-[10px] opacity-60">
                          {node}
                        </div>
                        <div className="font-serif-display text-3xl mt-1 tabular-nums">
                          {skuStock}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSkuStock((s) => Math.max(0, s - 1));
                        setSeq((n) => n + 1);
                      }}
                      className="px-4 py-2 text-xs font-mono-tech border border-current hover:opacity-75 cursor-pointer"
                    >
                      Emit Sale (-1)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSkuStock((s) => s + 5);
                        setSeq((n) => n + 1);
                      }}
                      className="px-4 py-2 text-xs font-mono-tech border border-current/35 hover:border-current inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Restock (+5)</span>
                    </button>
                  </div>
                </div>
              )}

              {/* ShopCast Live Cue Matrix */}
              {work.id === 'shopcast' && (
                <div className="border border-current/25 p-5 space-y-4">
                  <div className="flex items-center justify-between font-mono-tech text-xs">
                    <span>BROADCAST CUE TIMELINE</span>
                    <span className="opacity-65">{cues[activeCue].price}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {cues.map((c, idx) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => setActiveCue(idx)}
                        className={`p-3 text-left border transition-all cursor-pointer ${
                          activeCue === idx
                            ? 'border-current opacity-100'
                            : 'border-current/20 opacity-55 hover:opacity-100'
                        }`}
                      >
                        <div className="font-mono-tech text-[10px]">{c.code}</div>
                        <div className="text-xs font-semibold mt-1 truncate">
                          {c.label}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* CribWatch Live Symmetrical Acoustic Sentinel */}
              {work.id === 'cribwatch' && (
                <div className="border border-current/25 p-5 space-y-4">
                  <div className="flex items-center justify-between font-mono-tech text-xs">
                    <span>QUIET SENTINEL TELEMETRY</span>
                    <span className="opacity-65 tabular-nums">
                      {cribTelemetry.db} · {cribTelemetry.cadence} · {cribTelemetry.dispatch}
                    </span>
                  </div>

                  {/* Symmetrical Monochrome Acoustic Envelope */}
                  <div className="h-20 border border-current/20 px-4 flex items-center justify-center gap-2">
                    {cribTelemetry.bars.map((heightPct, idx) => (
                      <div
                        key={idx}
                        className="w-2 bg-current transition-all duration-200"
                        style={{ height: `${heightPct}%`, opacity: idx === 4 ? 1 : 0.65 }}
                      />
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {(
                        [
                          { id: 'quiet', label: 'Quiet Rest' },
                          { id: 'stirring', label: 'Stirring' },
                          { id: 'alert', label: 'Active Cry' },
                        ] as const
                      ).map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setCribState(mode.id)}
                          className={`px-3 py-1.5 text-xs font-mono-tech border transition-colors cursor-pointer ${
                            cribState === mode.id
                              ? 'border-current opacity-100'
                              : 'border-current/25 opacity-55 hover:opacity-100'
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5 font-mono-tech text-[11px]">
                      <span className="opacity-55 mr-1">GATE</span>
                      {(['low', 'balanced', 'strict'] as const).map((level) => (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setSensitivity(level)}
                          className={`px-2 py-1 border uppercase cursor-pointer ${
                            sensitivity === level
                              ? 'border-current opacity-100'
                              : 'border-current/20 opacity-50 hover:opacity-100'
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Open Lab Module List */}
              {work.id === 'pappater-lab' && (
                <div className="border border-current/25 p-5 font-mono-tech text-xs space-y-2">
                  <div className="opacity-55 mb-2">PARENT REPOSITORY TREE</div>
                  {work.modules.map((m) => (
                    <div key={m} className="flex items-center justify-between">
                      <span>└─ {m}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </article>
  );
};

export const WorkCurtains: React.FC<WorkCurtainsProps> = ({ typeVoice }) => {
  return (
    <section id="works" className="relative">
      {/* Opposing Monochrome Marquee Bands */}
      <div className="border-b border-current/15 py-3 overflow-hidden select-none">
        <div className="animate-marquee-left font-mono-tech text-xs tracking-widest uppercase flex items-center gap-8">
          {[0, 1].map((loop) => (
            <div key={loop} className="flex items-center gap-8 pr-8">
              <span>01 StoreSync</span>
              <span aria-hidden="true">—</span>
              <span>02 ShopCast</span>
              <span aria-hidden="true">—</span>
              <span>03 CribWatch</span>
              <span aria-hidden="true">—</span>
              <span>04 Open Studio</span>
              <span aria-hidden="true">—</span>
              <span>Black &amp; White Symmetry</span>
              <span aria-hidden="true">—</span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-b border-current/15 py-2.5 overflow-hidden select-none opacity-60">
        <div className="animate-marquee-right font-serif-display italic text-lg flex items-center gap-10">
          {[0, 1].map((loop) => (
            <div key={loop} className="flex items-center gap-10 pr-10">
              <span>Pappater builds any solution</span>
              <span aria-hidden="true">·</span>
              <span>Click any work below to unfold architecture inline</span>
              <span aria-hidden="true">·</span>
              <span>github.com/pappater</span>
              <span aria-hidden="true">·</span>
              <span>pappater.github.io/noir</span>
              <span aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      </div>

      {STUDIO_WORKS.map((work, idx) => (
        <WorkCurtainRow
          key={work.id}
          work={work}
          typeVoice={typeVoice}
          defaultOpen={idx === 0}
        />
      ))}
    </section>
  );
};
