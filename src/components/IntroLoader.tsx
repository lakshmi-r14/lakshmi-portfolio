import { useEffect, useState } from 'react';
import { PORTFOLIO_IDENTITY } from '../data/portfolioContent';

interface IntroLoaderProps {
  onDone: () => void;
}

export function IntroLoader({ onDone }: IntroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onDone();
      return;
    }

    const start = performance.now();
    const duration = 1100;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        window.setTimeout(onDone, 520);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onDone]);

  const handleSkip = () => {
    setLeaving(true);
    window.setTimeout(onDone, 220);
  };

  const stageLabel =
    progress < 35 ? 'LOADING STORY' : progress < 75 ? 'MOUNTING INTERFACE' : 'READY';

  return (
    <div
      className={`intro-loader ${leaving ? 'is-leaving' : ''}`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="intro-loader__frame">
        <div className="intro-loader__top">
          <span>{stageLabel}</span>
          <span>{String(progress).padStart(3, '0')}%</span>
        </div>
        <h1 className="intro-loader__name">{PORTFOLIO_IDENTITY.fullName}</h1>
        <p className="intro-loader__sub">&gt; curiosity.build() &rarr; code.create()</p>
        <div className="intro-loader__track" aria-hidden="true">
          <div className="intro-loader__bar" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <button type="button" className="intro-loader__skip" onClick={handleSkip}>
        Skip Intro
      </button>
    </div>
  );
}
