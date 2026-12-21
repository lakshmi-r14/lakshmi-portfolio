import { useEffect, useMemo, useRef, useState } from 'react';

interface ScrollRevealTextProps {
  text: string;
  eyebrow?: string;
  handNote?: string;
}

export function ScrollRevealText({ text, eyebrow, handNote }: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const words = useMemo(() => text.split(' ').filter(Boolean), [text]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.88;
      const end = vh * 0.25;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section ref={containerRef} className="manifesto-band" aria-label="Curiosity and direction">
      <div className="container manifesto-band__inner">
        {eyebrow && <span className="manifesto-band__eyebrow">{eyebrow}</span>}

        <p className="scroll-reveal-text">
          {words.map((word, idx) => {
            const threshold = idx / Math.max(1, words.length);
            const windowSize = 1 / Math.max(4, words.length * 0.6);
            const local = Math.max(
              0,
              Math.min(1, (progress - threshold + windowSize * 0.5) / windowSize)
            );
            const alpha = 0.28 + local * 0.72;
            const weight = local > 0.62 ? 700 : local > 0.35 ? 600 : 400;

            return (
              <span
                key={`${word}-${idx}`}
                className="scroll-reveal-word"
                style={{
                  color:
                    local > 0.6
                      ? `rgba(92, 22, 46, ${alpha.toFixed(3)})`
                      : `rgba(114, 88, 95, ${alpha.toFixed(3)})`,
                  fontWeight: weight,
                }}
              >
                {word}
              </span>
            );
          })}
        </p>

        {handNote && <p className="manifesto-band__note">{handNote}</p>}
      </div>
    </section>
  );
}
