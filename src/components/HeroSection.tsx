import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Maximize2 } from 'lucide-react';
import { useRef } from 'react';
import {
  HERO_PORTRAIT,
  PORTFOLIO_IDENTITY,
  type PolaroidItem,
  type SectionId,
} from '../data/portfolioContent';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
  onOpenLightbox: (item: PolaroidItem) => void;
  onTriggerEasterEgg: (source: string) => void;
}

export function HeroSection({
  onNavigate,
  onOpenLightbox,
  onTriggerEasterEgg,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--spot-x', `${x}%`);
    el.style.setProperty('--spot-y', `${y}%`);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero"
      aria-label="Introduction"
      onPointerMove={handlePointerMove}
    >
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="hero__spotlight" aria-hidden="true" />

      <div className="container hero__layout">
        <div>
          <div className="hero__eyebrow">
            <span className="hero__pulse" aria-hidden="true" />
            <span>{PORTFOLIO_IDENTITY.fullName} · {PORTFOLIO_IDENTITY.roleLine}</span>
          </div>

          <h1 className="hero__headline">
            <span className="hero__headline-line">{PORTFOLIO_IDENTITY.headlineLine1}</span>
            <span className="hero__headline-line">{PORTFOLIO_IDENTITY.headlineLine2}</span>
            <span className="hero__headline-line">{PORTFOLIO_IDENTITY.headlineLine3}</span>
          </h1>

          <p className="hero__tagline">{PORTFOLIO_IDENTITY.tagline}</p>
          <p className="hero__intro">{PORTFOLIO_IDENTITY.intro}</p>

          <div className="hero__ctas">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onNavigate('projects')}
            >
              <span>View My Work</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => onNavigate('story')}
            >
              <span>Explore My Journey</span>
              <ArrowDown size={14} aria-hidden="true" />
            </button>

            <a
              href={PORTFOLIO_IDENTITY.resumePdfUrl}
              download={PORTFOLIO_IDENTITY.resumeFileName}
              className="btn btn--ghost"
            >
              <Download size={14} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero__meta-row">
            <a
              href={PORTFOLIO_IDENTITY.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social"
            >
              <Github size={14} aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>

            <span className="hero__sep" aria-hidden="true">
              /
            </span>

            <a
              href={PORTFOLIO_IDENTITY.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social"
            >
              <Linkedin size={14} aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="hero__hint"
              onClick={() => onTriggerEasterEgg('Shift+L hint')}
              title="Press Shift + L anytime for a surprise"
            >
              [ Shift + L ]
            </button>
          </div>
        </div>

        <div className="hero-portrait">
          <div className="hero-portrait__checker" aria-hidden="true" />
          <button
            type="button"
            className="hero-portrait__card"
            onClick={() => onOpenLightbox(HERO_PORTRAIT)}
            aria-label="Inspect portrait of Lakshmi R."
          >
            <div className="hero-portrait__frame">
              <img
                src={HERO_PORTRAIT.imageSrc}
                alt={HERO_PORTRAIT.imageAlt}
                className="hero-portrait__img"
              />
              <span className="hero-portrait__zoom" aria-hidden="true">
                <Maximize2 size={12} />
              </span>
            </div>
            <div className="hero-portrait__foot">
              <div>
                <span className="hero-portrait__name">{PORTFOLIO_IDENTITY.fullName}</span>
                <div className="mono-tag" style={{ fontSize: '9px' }}>
                  {PORTFOLIO_IDENTITY.location}
                </div>
              </div>
              <span className="mono-tag" style={{ fontSize: '9px', color: 'var(--burgundy)' }}>
                MCA · 2026–2028
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
