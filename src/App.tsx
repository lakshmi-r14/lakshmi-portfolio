import { useCallback, useEffect, useRef, useState } from 'react';
import { ChapterStoryPage } from './components/ChapterStoryPage';
import { ContactSection } from './components/ContactSection';
import { DeveloperTerminal } from './components/DeveloperTerminal';
import { EasterEggModal } from './components/EasterEggModal';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { IntroLoader } from './components/IntroLoader';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrapbookSection } from './components/ScrapbookSection';
import { ScrollRevealText } from './components/ScrollRevealText';
import { SkillsSection } from './components/SkillsSection';
import { StoryChaptersSection } from './components/StoryChaptersSection';
import {
  JOURNEY_CHAPTERS,
  PORTFOLIO_IDENTITY,
  type JourneyChapter,
  type PolaroidItem,
  type SectionId,
} from './data/portfolioContent';

const SECTION_IDS: SectionId[] = [
  'hero',
  'story',
  'education',
  'projects',
  'experience',
  'skills',
  'terminal',
  'contact',
  'scrapbook',
];

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

function readStoryHash(): JourneyChapter['id'] | null {
  const hash = window.location.hash;
  if (!hash.startsWith('#/story/')) return null;
  const id = hash.replace('#/story/', '') as JourneyChapter['id'];
  return JOURNEY_CHAPTERS.some((c) => c.id === id) ? id : null;
}

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [storyPageId, setStoryPageId] = useState<JourneyChapter['id'] | null>(() =>
    typeof window !== 'undefined' ? readStoryHash() : null
  );
  const [lightboxItem, setLightboxItem] = useState<PolaroidItem | null>(null);
  const [easterEgg, setEasterEgg] = useState<{ open: boolean; source: string }>({
    open: false,
    source: '',
  });
  const konamiIdx = useRef(0);

  const triggerEasterEgg = useCallback((source: string) => {
    setEasterEgg({ open: true, source });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = readStoryHash();
      setStoryPageId(next);
      if (next) window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.shiftKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        triggerEasterEgg('Shift + L shortcut');
        return;
      }

      const expected = KONAMI[konamiIdx.current];
      if (e.key.toLowerCase() === expected.toLowerCase()) {
        konamiIdx.current += 1;
        if (konamiIdx.current === KONAMI.length) {
          konamiIdx.current = 0;
          triggerEasterEgg('Konami code');
        }
      } else {
        konamiIdx.current = 0;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerEasterEgg]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (storyPageId) return;
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [storyPageId]);

  const handleOpenChapterPage = useCallback((id: JourneyChapter['id']) => {
    setStoryPageId(id);
    window.location.hash = `#/story/${id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackFromStory = useCallback(() => {
    setStoryPageId(null);
    if (window.location.hash.startsWith('#/story/')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    requestAnimationFrame(() => {
      const el = document.getElementById('story');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const handleNavigate = useCallback(
    (id: SectionId) => {
      setActiveSection(id);
      if (storyPageId) {
        setStoryPageId(null);
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        requestAnimationFrame(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return;
      }
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [storyPageId]
  );

  const activeStoryChapter = storyPageId
    ? JOURNEY_CHAPTERS.find((c) => c.id === storyPageId) ?? null
    : null;

  return (
    <>
      {showLoader && <IntroLoader onDone={() => setShowLoader(false)} />}

      <Navbar
        activeSection={activeSection}
        isScrolled={isScrolled}
        onNavigate={handleNavigate}
        onTriggerEasterEgg={triggerEasterEgg}
      />

      {activeStoryChapter ? (
        <ChapterStoryPage
          chapter={activeStoryChapter}
          onBack={handleBackFromStory}
          onOpenChapter={handleOpenChapterPage}
          onOpenLightbox={setLightboxItem}
        />
      ) : (
        <main>
          <HeroSection
            onNavigate={handleNavigate}
            onOpenLightbox={setLightboxItem}
            onTriggerEasterEgg={triggerEasterEgg}
          />
          <div className="checker-strip" aria-hidden="true" />
          <ScrollRevealText
            eyebrow="Curiosity & Direction"
            text={PORTFOLIO_IDENTITY.manifestoText}
            handNote={PORTFOLIO_IDENTITY.closingQuote}
          />
          <StoryChaptersSection
            onOpenLightbox={setLightboxItem}
            onOpenChapterPage={handleOpenChapterPage}
          />
          <EducationSection onOpenChapterPage={handleOpenChapterPage} />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <DeveloperTerminal onTriggerEasterEgg={triggerEasterEgg} />
          <ContactSection />
          <ScrapbookSection onOpenLightbox={setLightboxItem} />
        </main>
      )}

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <span>
            {PORTFOLIO_IDENTITY.fullName} — {PORTFOLIO_IDENTITY.closingQuote}
          </span>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
            <span>
              {PORTFOLIO_IDENTITY.location} · {PORTFOLIO_IDENTITY.email}
            </span>
            <button
              type="button"
              className="easter-trigger"
              onClick={() => triggerEasterEgg('Hidden footer star')}
              aria-label="Open hidden easter egg"
              title="✦"
            >
              ✦
            </button>
          </div>
        </div>
      </footer>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
      <EasterEggModal
        open={easterEgg.open}
        source={easterEgg.source}
        onClose={() => setEasterEgg({ open: false, source: '' })}
      />
    </>
  );
}
