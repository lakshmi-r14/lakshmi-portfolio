import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Code2,
  Compass,
  Crown,
  FlaskConical,
  Mic,
  Palette,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { useState } from 'react';
import {
  ACHIEVEMENT_CHAPTERS,
  type AchievementMilestone,
  type JourneyChapter,
  type PolaroidItem,
} from '../data/portfolioContent';

interface StoryChaptersSectionProps {
  onOpenLightbox: (item: PolaroidItem) => void;
  onOpenChapterPage: (id: JourneyChapter['id']) => void;
}

function PixelIcon({ name }: { name: AchievementMilestone['pixelIcon'] }) {
  switch (name) {
    case 'crown':
      return <Crown size={14} strokeWidth={1.7} aria-hidden="true" />;
    case 'mic':
      return <Mic size={14} strokeWidth={1.7} aria-hidden="true" />;
    case 'flask':
      return <FlaskConical size={14} strokeWidth={1.7} aria-hidden="true" />;
    case 'trophy':
      return <Trophy size={14} strokeWidth={1.7} aria-hidden="true" />;
    case 'palette':
      return <Palette size={14} strokeWidth={1.7} aria-hidden="true" />;
    case 'code':
      return <Code2 size={14} strokeWidth={1.7} aria-hidden="true" />;
    case 'compass':
      return <Compass size={14} strokeWidth={1.7} aria-hidden="true" />;
    default:
      return <Sparkles size={14} strokeWidth={1.7} aria-hidden="true" />;
  }
}

export function StoryChaptersSection({
  onOpenLightbox,
  onOpenChapterPage,
}: StoryChaptersSectionProps) {
  const [openChapterId, setOpenChapterId] = useState<string>('chapter-01');

  return (
    <section id="story" className="section" aria-labelledby="story-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-index">01 / Storytelling &amp; Milestones</span>
            <h2 id="story-heading" className="section-title">
              Every milestone <em>has a story.</em>
            </h2>
          </div>
          <p className="section-lead">
            Three concise chapters tracing leadership, stage achievements, academic distinction, and
            growth into Computer Science.
          </p>
        </div>

        <div className="story-chapters" aria-label="Achievement storytelling chapters">
          {ACHIEVEMENT_CHAPTERS.map((chapter, idx) => {
            const isOpen = openChapterId === chapter.id;
            return (
              <article
                key={chapter.id}
                className={`chapter-panel ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="chapter-panel__head"
                  onClick={() => setOpenChapterId(isOpen ? '' : chapter.id)}
                  aria-expanded={isOpen}
                >
                  <div className="chapter-num-box" aria-hidden="true">
                    0{idx + 1}
                  </div>

                  <div>
                    <div className="chapter-panel__meta">
                      <span className="pixel-tag">{chapter.chapterNumber}</span>
                      <span className="mono-tag" style={{ color: 'var(--ink-dim)' }}>
                        {chapter.period}
                      </span>
                    </div>
                    <h3 className="chapter-panel__title">{chapter.title}</h3>
                    <p className="chapter-panel__sub">{chapter.subtitle}</p>
                  </div>

                  <span className="chapter-panel__toggle">
                    <span>{isOpen ? 'Close' : 'Open'}</span>
                    {isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="chapter-panel__body">
                    <p className="chapter-panel__narrative">{chapter.narrative}</p>

                    <div className="milestone-list">
                      {chapter.milestones.map((m) => (
                        <div
                          key={m.id}
                          className="milestone-item"
                          style={{ cursor: m.photoSrc ? 'pointer' : 'default' }}
                          onClick={() => {
                            if (!m.photoSrc) return;
                            onOpenLightbox({
                              id: m.id,
                              folderId: 'school',
                              caption: m.title,
                              tag: `${chapter.chapterNumber} · ${m.tag.toUpperCase()}`,
                              place: m.caption,
                              story: m.detail,
                              note: 'Press Escape or click outside to close.',
                              tiltDeg: 0,
                              tapeAngle: 0,
                              dateLabel: m.code,
                              imageSrc: m.photoSrc,
                              imageAlt: m.photoAlt ?? m.title,
                            });
                          }}
                        >
                          <div className="milestone-item__head">
                            <span className="milestone-item__icon">
                              <PixelIcon name={m.pixelIcon} />
                            </span>
                            <span className="mono-tag" style={{ fontSize: '9px' }}>
                              {m.tag}
                            </span>
                          </div>
                          <h4 className="milestone-item__title">{m.title}</h4>
                          <p className="milestone-item__detail">{m.detail}</p>
                          <div className="milestone-item__caption">
                            {m.caption}
                            {m.photoSrc && ' · view ↗'}
                          </div>
                        </div>
                      ))}
                    </div>

                    {chapter.linkedJourneyId && (
                      <div style={{ marginTop: 14 }}>
                        <button
                          type="button"
                          className="btn btn--ghost btn--sm"
                          onClick={() => onOpenChapterPage(chapter.linkedJourneyId!)}
                        >
                          <span>Full Chapter Page</span>
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
