
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  BookOpen,
  BriefcaseBusiness,
  Image as ImageIcon,
  Maximize2,
} from 'lucide-react';

import {
  JOURNEY_CHAPTERS,
  PORTFOLIO_IDENTITY,
  type JourneyChapter,
  type PolaroidItem,
} from '../data/portfolioContent';

interface AboutSectionProps {
  selectedChapterId: JourneyChapter['id'];
  onSelectChapter: (id: JourneyChapter['id']) => void;
  onOpenLightbox: (item: PolaroidItem) => void;
}

const icons = {
  school: BookOpen,
  'higher-sec': BookOpen,
  bca: GraduationCap,
  mca: BriefcaseBusiness,
};

export function AboutSection({
  selectedChapterId,
  onSelectChapter,
  onOpenLightbox,
}: AboutSectionProps) {
  const currentIndex = Math.max(
    0,
    JOURNEY_CHAPTERS.findIndex(
      (chapter) => chapter.id === selectedChapterId
    )
  );

  const active = JOURNEY_CHAPTERS[currentIndex];

  const moveChapter = (direction: -1 | 1) => {
    const nextIndex =
      (currentIndex + direction + JOURNEY_CHAPTERS.length) %
      JOURNEY_CHAPTERS.length;

    onSelectChapter(JOURNEY_CHAPTERS[nextIndex].id);
  };

  const openPhoto = () => {
    if (!active.photoSrc) return;

    const folderId: PolaroidItem['folderId'] =
      active.id === 'school' || active.id === 'higher-sec'
        ? 'school'
        : active.id === 'bca'
          ? 'devagiri'
          : 'rajagiri';

    onOpenLightbox({
      id: `chapter-${active.id}`,
      folderId,
      caption: active.photoCaption,
      tag: active.eraLabel,
      place: active.institution,
      story: active.summary,
      note: active.quote,
      tiltDeg: 0,
      tapeAngle: 0,
      dateLabel: active.period,
      imageSrc: active.photoSrc,
      imageAlt: `${active.institution} - ${active.photoCaption}`,
    });
  };

  return (
    <section
      id="about"
      className="about-story section"
      aria-labelledby="about-heading"
    >
      <div className="container">

        <div className="about-story__intro">
          <div className="about-story__intro-copy">
            <span className="about-story__eyebrow">
              01 / A LITTLE ABOUT ME
            </span>

            <h2
              id="about-heading"
              className="about-story__title"
            >
              A journey shaped by <em>curiosity.</em>
            </h2>
          </div>

          <p className="about-story__intro-text">
            {PORTFOLIO_IDENTITY.intro}
          </p>
        </div>

        <div className="about-story__summary">
          <span>MY STORY SO FAR</span>
          <p>{PORTFOLIO_IDENTITY.manifestoText}</p>
        </div>

        <div className="about-story__journey-heading">
          <div>
            <span className="about-story__eyebrow">
              THE CHAPTERS
            </span>

            <h3>
              Every step added <em>something new.</em>
            </h3>
          </div>

          <p>
            Select a chapter to read a little more about that
            part of my journey.
          </p>
        </div>

        <div className="about-story__layout">

          <div
            className="about-story__chapters"
            role="tablist"
            aria-label="Education journey chapters"
          >
            {JOURNEY_CHAPTERS.map((chapter) => {
              const Icon = icons[chapter.id];
              const isActive = chapter.id === active.id;

              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="about-chapter-panel"
                  className={`about-story__chapter ${
                    isActive ? 'is-active' : ''
                  }`}
                  onClick={() =>
                    onSelectChapter(chapter.id)
                  }
                >
                  <span className="about-story__chapter-number">
                    {chapter.stepNumber}
                  </span>

                  <span className="about-story__chapter-icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>

                  <span className="about-story__chapter-label">
                    <strong>{chapter.eraLabel}</strong>
                    <small>{chapter.period}</small>
                  </span>

                  <span className="about-story__chapter-arrow">
                    ↗
                  </span>
                </button>
              );
            })}
          </div>

          <article
            id="about-chapter-panel"
            className="about-story__detail"
            role="tabpanel"
            aria-live="polite"
            aria-label={`${active.eraLabel} chapter`}
          >
            <div className="about-story__detail-top">
              <span>{active.stepNumber} / 04</span>

              <span className="about-story__status">
                {active.status}
              </span>
            </div>

            <h3>{active.title}</h3>

            <p className="about-story__institution">
              {active.institution}
            </p>

            <p className="about-story__description">
              {active.summary}
            </p>

            <ul className="about-story__highlights">
              {active.highlights
                .filter(
                  (item) =>
                    !item.toLowerCase().includes('placeholder')
                )
                .map((item) => (
                  <li key={item}>{item}</li>
                ))}
            </ul>

            {active.photoSrc ? (
              <button
                type="button"
                className="about-story__photo"
                onClick={openPhoto}
              >
                <img
                  src={active.photoSrc}
                  alt={`${active.institution} - ${active.photoCaption}`}
                />

                <span>
                  <Maximize2 size={14} />
                  View photograph
                </span>
              </button>
            ) : (
              <div className="about-story__photo-placeholder">
                <ImageIcon size={20} />

                <span>
                  Photograph can be added for this chapter
                </span>
              </div>
            )}

            <div className="about-story__note">
              <strong>A note from this chapter</strong>

              <p>{active.quote}</p>
            </div>

            <div className="about-story__controls">
              <button
                type="button"
                onClick={() => moveChapter(-1)}
                aria-label="Previous chapter"
              >
                <ArrowLeft size={16} />
                Previous
              </button>

              <span>{active.stepNumber} of 04</span>

              <button
                type="button"
                onClick={() => moveChapter(1)}
                aria-label="Next chapter"
              >
                Next
                <ArrowRight size={16} />
              </button>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}
