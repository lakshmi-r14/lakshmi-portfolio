import { ArrowLeft, ArrowRight, ExternalLink, MapPin } from 'lucide-react';
import { JOURNEY_CHAPTERS, type JourneyChapter, type PolaroidItem } from '../data/portfolioContent';

interface ChapterStoryPageProps {
  chapter: JourneyChapter;
  onBack: () => void;
  onOpenChapter: (id: JourneyChapter['id']) => void;
  onOpenLightbox: (item: PolaroidItem) => void;
}

export function ChapterStoryPage({
  chapter,
  onBack,
  onOpenChapter,
  onOpenLightbox,
}: ChapterStoryPageProps) {
  const currentIdx = Math.max(
    0,
    JOURNEY_CHAPTERS.findIndex((c) => c.id === chapter.id)
  );
  const prevChapter =
    JOURNEY_CHAPTERS[(currentIdx - 1 + JOURNEY_CHAPTERS.length) % JOURNEY_CHAPTERS.length];
  const nextChapter = JOURNEY_CHAPTERS[(currentIdx + 1) % JOURNEY_CHAPTERS.length];

  return (
    <div className="story-page">
      <header className="story-page-hero">
        <div className="container">
          <button type="button" className="story-page-hero__back" onClick={onBack}>
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </button>

          <div>
            <span className="mono-tag">
              Chapter {chapter.stepNumber} · {chapter.eraLabel} · {chapter.period}
            </span>
            <h1 className="story-page-hero__title">{chapter.storyPageTitle}</h1>
            <p
              style={{
                margin: '0 0 18px',
                fontSize: 14.5,
                color: 'var(--ink-soft)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <MapPin size={14} aria-hidden="true" />
              <span>{chapter.storyPageSubtitle}</span>
            </p>
            <p className="story-page-hero__intro">{chapter.storyPageIntro}</p>

            <a
              href={chapter.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary btn--sm"
            >
              <MapPin size={13} aria-hidden="true" />
              <span>Open in Google Maps</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main className="story-page-body">
        <div className="container">
          <blockquote
            style={{
              margin: '0 0 42px',
              paddingLeft: 20,
              borderLeft: '2px solid var(--ink-ivory)',
              fontFamily: 'var(--font-editorial)',
              fontStyle: 'italic',
              fontSize: '1.45rem',
              color: 'var(--ink-soft)',
              maxWidth: 760,
            }}
          >
            {chapter.quote}
          </blockquote>

          <div className="story-memories-grid">
            {chapter.memories.map((memory) => {
              const openMemory = () =>
                onOpenLightbox({
                  id: memory.id,
                  folderId:
                    chapter.id === 'mca'
                      ? 'rajagiri'
                      : chapter.id === 'bca'
                        ? 'devagiri'
                        : 'school',
                  caption: memory.title,
                  tag: `${chapter.eraLabel.toUpperCase()} · ${memory.dateLabel}`,
                  place: memory.place,
                  story: memory.story,
                  note: memory.reflection,
                  tiltDeg: 0,
                  tapeAngle: 0,
                  dateLabel: memory.dateLabel,
                  imageSrc: memory.imageSrc,
                  imageAlt: memory.imageAlt,
                });

              return (
                <article key={memory.id} className="story-memory-card">
                  <div
                    className="story-memory-card__media"
                    role="button"
                    tabIndex={0}
                    onClick={openMemory}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openMemory();
                      }
                    }}
                  >
                    {memory.imageSrc && (
                      <img src={memory.imageSrc} alt={memory.imageAlt ?? memory.title} />
                    )}
                  </div>

                  <div className="story-memory-card__body">
                    <div className="story-memory-card__meta">
                      <span>{memory.dateLabel}</span>
                      <span>{memory.place}</span>
                    </div>
                    <h3>{memory.title}</h3>
                    <p className="story-memory-card__story">{memory.story}</p>
                    <div className="story-memory-card__tip">{memory.reflection}</div>
                  </div>
                </article>
              );
            })}
          </div>

          <nav className="story-chapter-pager" aria-label="Chapter pagination">
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => onOpenChapter(prevChapter.id)}
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>
                {prevChapter.stepNumber} · {prevChapter.shortLabel}
              </span>
            </button>

            <button type="button" className="btn btn--primary btn--sm" onClick={onBack}>
              <span>Return to Story</span>
            </button>

            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => onOpenChapter(nextChapter.id)}
            >
              <span>
                {nextChapter.stepNumber} · {nextChapter.shortLabel}
              </span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </nav>
        </div>
      </main>
    </div>
  );
}
