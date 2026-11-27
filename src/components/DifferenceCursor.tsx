import React, { useEffect, useRef, useState } from 'react';

export const DifferenceCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || reduced) return;

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) setVisible(true);

      const el = (e.target as HTMLElement | null)?.closest(
        '[data-cursor]'
      ) as HTMLElement | null;
      const next = el?.getAttribute('data-cursor') || '';
      setLabel((prev) => (prev === next ? prev : next));
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] hidden lg:block mix-blend-difference">
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full bg-white transition-[width,height] duration-200 flex items-center justify-center ${
          label ? 'w-20 h-20' : 'w-6 h-6'
        }`}
      >
        {label && (
          <span className="font-mono-tech text-[10px] font-medium tracking-widest uppercase text-black">
            {label}
          </span>
        )}
      </div>
    </div>
  );
};
