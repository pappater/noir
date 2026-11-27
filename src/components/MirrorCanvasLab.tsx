import React, { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw, Sparkles } from 'lucide-react';
import { STUDIO_EXPERIMENTS } from '../data/solutions';
import { PolarityMode } from './SymmetryHero';

interface MirrorCanvasLabProps {
  polarity: PolarityMode;
  onTriggerGravity: () => void;
}

export const MirrorCanvasLab: React.FC<MirrorCanvasLabProps> = ({
  polarity,
  onTriggerGravity,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const [strokeMode, setStrokeMode] = useState<'ribbon' | 'echo'>('ribbon');
  const [hoveredExp, setHoveredExp] = useState<number>(0);

  // Minimal inline transmission
  const [note, setNote] = useState('');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const isLight = polarity === 'paper';

  const clearCanvas = () => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
  };

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const resize = () => {
      c.width = c.offsetWidth;
      c.height = c.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const drawAtPoint = (clientX: number, clientY: number) => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    const rect = c.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    if (!lastPtRef.current) {
      lastPtRef.current = { x, y };
      return;
    }

    const prev = lastPtRef.current;
    const w = c.width;
    const h = c.height;

    ctx.strokeStyle = isLight
      ? 'rgba(5, 5, 5, 0.55)'
      : 'rgba(255, 255, 255, 0.6)';
    ctx.fillStyle = isLight
      ? 'rgba(5, 5, 5, 0.5)'
      : 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 1.25;

    // 4-Quadrant Symmetrical Mirror Points
    const pairs: [number, number, number, number][] = [
      [prev.x, prev.y, x, y],
      [w - prev.x, prev.y, w - x, y],
      [prev.x, h - prev.y, x, h - y],
      [w - prev.x, h - prev.y, w - x, h - y],
    ];

    if (strokeMode === 'ribbon') {
      pairs.forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      });
    } else {
      const dist = Math.hypot(x - prev.x, y - prev.y);
      if (dist > 14) {
        ctx.font = 'italic 16px "Cormorant Garamond", serif';
        ctx.textAlign = 'center';
        pairs.forEach(([, , x2, y2]) => {
          ctx.fillText('Pappater', x2, y2);
        });
        lastPtRef.current = { x, y };
        return;
      }
    }

    lastPtRef.current = { x, y };
  };

  const handleDrawMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    drawAtPoint(e.clientX, e.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const touch = e.touches[0];
    if (touch) {
      drawAtPoint(touch.clientX, touch.clientY);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || note.trim().length < 4) return;
    setSent(true);
  };

  return (
    <section className="relative px-6 sm:px-12 py-20 space-y-20">
      {/* Symmetrical Capabilities Matrix */}
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 text-center lg:text-left">
          <div className="font-mono-tech text-[11px] uppercase tracking-widest opacity-55 mb-3">
            05 · Symmetrical Discipline
          </div>
          <h2 className="font-serif-display text-4xl sm:text-5xl leading-tight">
            Anything worth{' '}
            <em className="italic font-light">imagining</em> can be structured.
          </h2>
          <p className="mt-4 text-sm opacity-70 leading-relaxed max-w-[44ch] mx-auto lg:mx-0">
            Pappater spans commerce grids, live media streams, experimental
            typography, and custom tools—built from pure first principles.
          </p>
        </div>

        <div className="lg:col-span-7 border-t border-current/15 divide-y divide-current/15">
          {STUDIO_EXPERIMENTS.map((item, idx) => (
            <div
              key={item.index}
              onMouseEnter={() => setHoveredExp(idx)}
              className="py-4 flex items-center justify-between gap-4 cursor-default"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono-tech text-xs opacity-45">
                  {item.index}
                </span>
                <span
                  className={`font-serif-display text-2xl sm:text-3xl transition-transform duration-200 ${
                    hoveredExp === idx ? 'italic translate-x-2' : ''
                  }`}
                >
                  {item.title}
                </span>
              </div>
              <div className="font-mono-tech text-xs opacity-60">
                {item.partner} · {item.year}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive 4-Quadrant Mirror Ink Canvas */}
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3 text-xs font-mono-tech">
          <span>
            INTERACTIVE 4-WAY SYMMETRY CANVAS · MOVE POINTER INSIDE TO DRAW
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setStrokeMode((m) => (m === 'ribbon' ? 'echo' : 'ribbon'))
              }
              className="px-3 py-1 border border-current/25 hover:border-current cursor-pointer"
            >
              Brush: {strokeMode === 'ribbon' ? 'Ink Lines' : 'Type Echo'}
            </button>
            <button
              type="button"
              onClick={clearCanvas}
              className="px-3 py-1 border border-current/25 hover:border-current inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear</span>
            </button>
            <button
              type="button"
              onClick={onTriggerGravity}
              className="px-3 py-1 border border-current hover:opacity-75 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span>Gravity Toy (G)</span>
            </button>
          </div>
        </div>

        <div className="relative h-72 sm:h-96 border border-current/25 overflow-hidden">
          {/* Quadrant Hairlines */}
          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-current/15" />
          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-current/15" />
          <canvas
            ref={canvasRef}
            data-cursor="DRAW"
            onMouseMove={handleDrawMove}
            onMouseLeave={() => {
              lastPtRef.current = null;
            }}
            onTouchStart={(e) => {
              const touch = e.touches[0];
              if (touch) {
                const rect = e.currentTarget.getBoundingClientRect();
                lastPtRef.current = {
                  x: touch.clientX - rect.left,
                  y: touch.clientY - rect.top,
                };
              }
            }}
            onTouchMove={handleTouchMove}
            onTouchEnd={() => {
              lastPtRef.current = null;
            }}
            className="w-full h-full block cursor-crosshair touch-none"
          />
        </div>
      </div>

      {/* Ultra-Minimal Centered Inline Transmission (NO footer) */}
      <div className="max-w-xl mx-auto text-center pt-6 pb-8 space-y-6">
        <div className="font-serif-display italic text-3xl sm:text-4xl">
          Start a conversation with Pappater
        </div>

        {sent ? (
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs border border-current px-4 py-2.5">
            <Check className="w-4 h-4" />
            <span>Logged for {email}</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-2"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="flex-1 px-3.5 py-2.5 text-xs bg-transparent border border-current/30 focus:outline-none focus:border-current"
            />
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Idea or project..."
              className="flex-[1.4] px-3.5 py-2.5 text-xs bg-transparent border border-current/30 focus:outline-none focus:border-current"
            />
            <button
              type="submit"
              className="px-5 py-2.5 text-xs font-mono-tech uppercase border border-current hover:opacity-75 cursor-pointer whitespace-nowrap"
            >
              Send
            </button>
          </form>
        )}

        <div className="font-mono-tech text-[11px] opacity-45">
          Keys: S for 50/50 Split Polarity · G for Falling Typography Physics ·
          Type &ldquo;pappater&rdquo;
        </div>
      </div>
    </section>
  );
};
