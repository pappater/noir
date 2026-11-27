import { useEffect, useRef, useState } from 'react';
import { DifferenceCursor } from './components/DifferenceCursor';
import { FallingTypographyEasterEgg } from './components/FallingTypographyEasterEgg';
import { MirrorCanvasLab } from './components/MirrorCanvasLab';
import { PolarityMode, SymmetryHero, TypeVoice } from './components/SymmetryHero';
import { WorkCurtains } from './components/WorkCurtains';

export function App() {
  const [polarity, setPolarity] = useState<PolarityMode>('noir');
  const [typeVoice, setTypeVoice] = useState<TypeVoice>('italic');
  const [gravityActive, setGravityActive] = useState(false);

  const keyBufferRef = useRef('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (isTyping) return;

      const k = e.key.toLowerCase();
      if (k === 's' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        setPolarity((p) =>
          p === 'noir' ? 'split' : p === 'split' ? 'paper' : 'noir'
        );
        return;
      }
      if (k === 'g' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        setGravityActive((prev) => !prev);
        return;
      }

      if (e.key.length === 1 && /^[a-z]$/i.test(e.key)) {
        keyBufferRef.current = (keyBufferRef.current + k).slice(-10);
        if (keyBufferRef.current.endsWith('pappater')) {
          keyBufferRef.current = '';
          setGravityActive(true);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const surfaceClass =
    polarity === 'noir'
      ? 'bg-[#050505] text-white'
      : polarity === 'paper'
        ? 'bg-[#FFFFFF] text-[#050505]'
        : 'text-white';

  return (
    <div className={`relative min-h-screen transition-colors duration-300 ${surfaceClass}`}>
      {/* 50/50 Split Polarity Background when 'split' mode is active */}
      {polarity === 'split' && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to right, #050505 0%, #050505 50%, #FFFFFF 50%, #FFFFFF 100%)',
          }}
        />
      )}

      {/* Central Vertical Architectural Symmetry Hairline */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 w-px z-30 ${
          polarity === 'split'
            ? 'bg-white mix-blend-difference opacity-40'
            : polarity === 'paper'
              ? 'bg-black/10'
              : 'bg-white/10'
        }`}
      />

      <DifferenceCursor />

      <main
        className={`relative z-10 ${
          polarity === 'split' ? 'mix-blend-difference text-white' : ''
        }`}
      >
        <SymmetryHero
          polarity={polarity}
          onChangePolarity={setPolarity}
          typeVoice={typeVoice}
          onChangeTypeVoice={setTypeVoice}
          onTriggerGravity={() => setGravityActive((g) => !g)}
        />

        <WorkCurtains typeVoice={typeVoice} />

        <MirrorCanvasLab
          polarity={polarity}
          onTriggerGravity={() => setGravityActive(true)}
        />
      </main>

      <FallingTypographyEasterEgg
        active={gravityActive}
        onClose={() => setGravityActive(false)}
      />
    </div>
  );
}

export default App;
