import { ChevronDown, ChevronUp, ExternalLink, MapPin } from 'lucide-react';
import { useState } from 'react';
import { JOURNEY_CHAPTERS, type JourneyChapter } from '../data/portfolioContent';

interface EducationSectionProps {
  onOpenChapterPage: (id: JourneyChapter['id']) => void;
}

const COMPACT_EDUCATION = [
  {
    id: 'school' as const,
    index: '01',
    degree: 'Schooling (Up to 10th)',
    institution: 'Bharathiya Vidya Bhavan, Vikas Vidyalaya, Ponnani',
    board: 'Nadakkavu, Malappuram',
    metric: 'School Captain',
    period: '10th Std',
  },
  {
    id: 'higher-sec' as const,
    index: '02',
    degree: 'Higher Secondary — Science',
    institution: 'Ideal English Higher Secondary School, Kadakkassery',
    board: 'Kerala State Board',
    metric: '97.8%',
    period: '2021 – 2023',
  },
  {
    id: 'bca' as const,
    index: '03',
    degree: 'BCA',
    institution: "St. Joseph's College (Autonomous), Devagiri, Kozhikode",
    board: '8.79 / 10 CGPA',
    metric: 'Fourth Rank',
    period: '2023 – 2026',
  },
  {
    id: 'mca' as const,
    index: '04',
    degree: 'MCA',
    institution: 'Rajagiri College of Social Sciences, Kochi',
    board: 'First Year · 1st Sem CR',
    metric: 'Current',
    period: '2026 – 2028',
  },
];

export function EducationSection({ onOpenChapterPage }: EducationSectionProps) {
  const [selectedId, setSelectedId] = useState<JourneyChapter['id']>('mca');
  const [showMap, setShowMap] = useState(false);

  const activeChapter =
    JOURNEY_CHAPTERS.find((c) => c.id === selectedId) ?? JOURNEY_CHAPTERS[3];

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeChapter.mapQuery
  )}&t=&z=${activeChapter.coordinates.zoom}&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="education" className="section section--alt" aria-labelledby="education-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-index">02 / Education</span>
            <h2 id="education-heading" className="section-title">
              Academic <em>timeline.</em>
            </h2>
          </div>
          <p className="section-lead">
            From schooling in Ponnani and Higher Secondary Science in Kadakkassery to Devagiri BCA
            and Rajagiri MCA.
          </p>
        </div>

        <div className="edu-timeline" role="list" aria-label="Academic milestones">
          {COMPACT_EDUCATION.map((item) => {
            const isSelected = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="listitem"
                className={`edu-item ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedId(item.id)}
              >
                <div className="edu-item__top">
                  <span className="mono-tag">{item.index}</span>
                  <span
                    className={`status-badge ${item.id === 'mca' ? 'status-badge--inverted' : ''}`}
                  >
                    {item.metric}
                  </span>
                </div>
                <h3 className="edu-item__degree">{item.degree}</h3>
                <p className="edu-item__inst">{item.institution}</p>
                <div className="edu-item__meta">
                  <span>{item.board}</span>
                  <span>{item.period}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="edu-footer-bar">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <MapPin size={14} color="#5c162e" aria-hidden="true" />
            <span className="mono-tag" style={{ color: 'var(--ink-soft)' }}>
              {activeChapter.locationLabel}
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => setShowMap((prev) => !prev)}
            >
              <MapPin size={13} aria-hidden="true" />
              <span>{showMap ? 'Hide Map' : 'Campus Map'}</span>
              {showMap ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>

            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => onOpenChapterPage(selectedId)}
            >
              <span>Chapter Photos</span>
            </button>
          </div>
        </div>

        {showMap && (
          <div className="edu-map-drawer">
            <div className="edu-map-drawer__bar">
              <div className="edu-map-pills">
                {JOURNEY_CHAPTERS.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    className={`edu-map-pill ${ch.id === selectedId ? 'active' : ''}`}
                    onClick={() => setSelectedId(ch.id)}
                  >
                    {ch.shortLabel}
                  </button>
                ))}
              </div>
              <a
                href={activeChapter.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mono-tag"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--burgundy)' }}
              >
                <span>Open Maps</span>
                <ExternalLink size={11} aria-hidden="true" />
              </a>
            </div>
            <iframe
              key={activeChapter.id}
              src={mapEmbedUrl}
              title={`Map of ${activeChapter.institution}`}
              className="edu-map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </div>
    </section>
  );
}
