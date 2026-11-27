import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface FallingLetter {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  char: string;
  size: number;
  filled: boolean;
}

export const FallingTypographyEasterEgg: React.FC<{
  active: boolean;
  onClose: () => void;
}> = ({ active, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -1000, y: -1000 });
  const itemsRef = useRef<FallingLetter[]>([]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const letters = 'PAPPATERSTORESYNCSHOPCASTCRIBWATCH010203'.split('');
    itemsRef.current = letters.map((char, i) => ({
      x: 60 + ((i + 0.5) / letters.length) * Math.max(200, canvas.width - 120),
      y: -60 - (i % 6) * 85,
      vx: (Math.random() - 0.5) * 3,
      vy: 1 + Math.random() * 2,
      rot: (Math.random() - 0.5) * 0.4,
      vrot: (Math.random() - 0.5) * 0.03,
      char,
      size: 46 + (i % 4) * 18,
      filled: i % 2 === 0,
    }));

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const ptr = pointerRef.current;
      for (const item of itemsRef.current) {
        item.vy += 0.25;

        const dx = item.x - ptr.x;
        const dy = item.y - ptr.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 150 && dist > 1) {
          const force = (150 - dist) / 150;
          item.vx += (dx / dist) * force * 2.2;
          item.vy += (dy / dist) * force * 2.2;
          item.vrot += (Math.random() - 0.5) * 0.02;
        }

        item.vx *= 0.985;
        item.vy *= 0.992;
        item.vrot *= 0.98;
        item.x += item.vx;
        item.y += item.vy;
        item.rot += item.vrot;

        const pad = item.size * 0.45;
        if (item.x < pad) {
          item.x = pad;
          item.vx = Math.abs(item.vx) * 0.78;
        } else if (item.x > canvas.width - pad) {
          item.x = canvas.width - pad;
          item.vx = -Math.abs(item.vx) * 0.78;
        }
        if (item.y > canvas.height - pad) {
          item.y = canvas.height - pad;
          item.vy = -Math.abs(item.vy) * 0.72;
        }

        ctx.save();
        ctx.translate(item.x, item.y);
        ctx.rotate(item.rot);
        ctx.font = `${item.filled ? '600' : 'italic 300'} ${item.size}px "Cormorant Garamond", Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        if (item.filled) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(item.char, 0, 0);
        } else {
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 1.25;
          ctx.strokeText(item.char, 0, 0);
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', onKey);
    };
  }, [active, onClose]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-50 mix-blend-difference pointer-events-auto">
      <canvas
        ref={canvasRef}
        onMouseMove={(e) => {
          pointerRef.current = { x: e.clientX, y: e.clientY };
        }}
        onClick={(e) => {
          const pool = 'PAPPATER';
          const char = pool[Math.floor(Math.random() * pool.length)];
          itemsRef.current.push({
            x: e.clientX,
            y: e.clientY,
            vx: (Math.random() - 0.5) * 10,
            vy: -8 - Math.random() * 4,
            rot: 0,
            vrot: (Math.random() - 0.5) * 0.08,
            char,
            size: 56 + Math.random() * 28,
            filled: Math.random() > 0.5,
          });
        }}
        className="w-full h-full block cursor-crosshair"
      />

      <button
        type="button"
        onClick={onClose}
        className="fixed top-6 right-6 px-4 py-2 border border-white text-white font-mono-tech text-xs uppercase tracking-widest inline-flex items-center gap-2 cursor-pointer bg-black/60"
      >
        <X className="w-3.5 h-3.5" />
        <span>Clear Gravity (ESC)</span>
      </button>
    </div>
  );
};
