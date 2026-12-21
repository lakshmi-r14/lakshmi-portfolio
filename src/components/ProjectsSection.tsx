import { ArrowUpRight, Check, Github } from 'lucide-react';
import { PORTFOLIO_IDENTITY, PROJECTS, type ProjectItem } from '../data/portfolioContent';

function MediBlockPreview() {
  return (
    <svg
      viewBox="0 0 420 220"
      width="100%"
      height="100%"
      role="img"
      aria-label="Conceptual blockchain ledger diagram for MediBlock"
      style={{ maxWidth: 420 }}
    >
      <defs>
        <pattern id="mb-grid" width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M 22 0 L 0 0 0 22" fill="none" stroke="rgba(92,22,46,0.08)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="420" height="220" fill="url(#mb-grid)" />
      <line x1="115" y1="106" x2="155" y2="106" stroke="#5c162e" strokeWidth="1.2" strokeDasharray="4 4" />
      <line x1="265" y1="106" x2="305" y2="106" stroke="#5c162e" strokeWidth="1.2" strokeDasharray="4 4" />

      <g transform="translate(24, 62)">
        <rect width="92" height="88" fill="#fbf7f2" stroke="rgba(92,22,46,0.35)" />
        <text x="12" y="22" fill="#72585f" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          BLOCK 01
        </text>
        <line x1="12" y1="32" x2="80" y2="32" stroke="rgba(92,22,46,0.18)" />
        <text x="12" y="50" fill="#3f0e1f" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          PATIENT
        </text>
        <text x="12" y="65" fill="#72585f" fontSize="8" fontFamily="JetBrains Mono, monospace">
          RECORDS
        </text>
      </g>

      <g transform="translate(155, 48)">
        <rect width="110" height="116" fill="#5c162e" />
        <text x="14" y="24" fill="#e6cbb0" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          BLOCK 02
        </text>
        <line x1="14" y1="36" x2="96" y2="36" stroke="rgba(249,243,235,0.22)" />
        <text x="14" y="56" fill="#f9f3eb" fontSize="11.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          MEDIBLOCK
        </text>
        <text x="14" y="74" fill="#e8ddd0" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          IMMUTABLE
        </text>
        <text x="14" y="88" fill="#e8ddd0" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          LEDGER
        </text>
      </g>

      <g transform="translate(305, 62)">
        <rect width="92" height="88" fill="#fbf7f2" stroke="rgba(92,22,46,0.35)" />
        <text x="12" y="22" fill="#72585f" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          BLOCK 03
        </text>
        <line x1="12" y1="32" x2="80" y2="32" stroke="rgba(92,22,46,0.18)" />
        <text x="12" y="50" fill="#3f0e1f" fontSize="10" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          PRIVACY
        </text>
        <text x="12" y="65" fill="#72585f" fontSize="8" fontFamily="JetBrains Mono, monospace">
          INTEGRITY
        </text>
      </g>

      <text x="210" y="196" textAnchor="middle" fill="#72585f" fontSize="8.5" letterSpacing="1.8" fontFamily="JetBrains Mono, monospace">
        BLOCKCHAIN HEALTHCARE CONCEPT
      </text>
    </svg>
  );
}

function HostelHivePreview() {
  return (
    <svg
      viewBox="0 0 320 150"
      width="100%"
      height="100%"
      role="img"
      aria-label="Minimal architectural preview for Hostel Hive"
      style={{ maxWidth: 300 }}
    >
      <rect x="64" y="28" width="192" height="92" fill="#fbf7f2" stroke="rgba(92,22,46,0.38)" />
      <rect x="64" y="28" width="192" height="22" fill="#5c162e" />
      <circle cx="78" cy="39" r="3" fill="#e6cbb0" />
      <circle cx="90" cy="39" r="3" fill="rgba(249,243,235,0.45)" />
      <text x="160" y="42" textAnchor="middle" fill="#f9f3eb" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
        HOSTEL HIVE
      </text>
      <rect x="82" y="64" width="44" height="40" fill="#eee4d7" stroke="rgba(92,22,46,0.22)" />
      <rect x="138" y="64" width="44" height="40" fill="#eee4d7" stroke="rgba(92,22,46,0.22)" />
      <rect x="194" y="64" width="44" height="40" fill="#eee4d7" stroke="rgba(92,22,46,0.22)" />
      <line x1="92" y1="78" x2="116" y2="78" stroke="#5c162e" strokeWidth="1.5" />
      <line x1="148" y1="78" x2="172" y2="78" stroke="#5c162e" strokeWidth="1.5" />
      <line x1="204" y1="78" x2="228" y2="78" stroke="#5c162e" strokeWidth="1.5" />
      <text x="160" y="138" textAnchor="middle" fill="#72585f" fontSize="8" letterSpacing="1.5" fontFamily="JetBrains Mono, monospace">
        APPLICATION BUILD
      </text>
    </svg>
  );
}

function FitnessPreview() {
  return (
    <svg
      viewBox="0 0 320 150"
      width="100%"
      height="100%"
      role="img"
      aria-label="Minimal web preview for Fitness Centre website"
      style={{ maxWidth: 300 }}
    >
      <rect x="52" y="24" width="216" height="96" fill="#fbf7f2" stroke="rgba(92,22,46,0.38)" />
      <line x1="52" y1="44" x2="268" y2="44" stroke="rgba(92,22,46,0.18)" />
      <text x="66" y="38" fill="#5c162e" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
        FITNESS_CENTRE
      </text>
      <path d="M 74 96 L 106 82 L 138 90 L 176 62 L 214 74 L 246 56" fill="none" stroke="#5c162e" strokeWidth="2.2" />
      <circle cx="176" cy="62" r="4" fill="#5c162e" />
      <circle cx="246" cy="56" r="4" fill="#5c162e" />
      <line x1="74" y1="106" x2="246" y2="106" stroke="rgba(92,22,46,0.18)" strokeDasharray="3 3" />
      <text x="160" y="138" textAnchor="middle" fill="#72585f" fontSize="8" letterSpacing="1.5" fontFamily="JetBrains Mono, monospace">
        WEB INTERFACE
      </text>
    </svg>
  );
}

function ProjectVisual({ type }: { type: ProjectItem['previewType'] }) {
  if (type === 'mediblock') return <MediBlockPreview />;
  if (type === 'hostelhive') return <HostelHivePreview />;
  return <FitnessPreview />;
}

export function ProjectsSection() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-index">03 / Projects</span>
            <h2 id="projects-heading" className="section-title">
              Selected <em>builds.</em>
            </h2>
          </div>
          <p className="section-lead">
            Three real repositories spanning blockchain healthcare concepts, application
            development, and web interfaces.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`project-card ${project.isFeatured ? 'project-card--featured' : ''}`}
            >
              <div className="project-card__visual">
                <span className="project-card__idx">#{project.index}</span>
                <ProjectVisual type={project.previewType} />
              </div>

              <div className="project-card__body">
                <span className="mono-tag" style={{ color: 'var(--burgundy)' }}>
                  {project.category}
                </span>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__note">“{project.storyNote}”</p>
                <p className="project-card__summary">{project.summary}</p>

                {project.bullets.length > 0 && (
                  <ul className="clean-bullets" style={{ marginBottom: 4 }}>
                    {project.bullets.map((b, i) => (
                      <li key={`${project.id}-b-${i}`}>
                        <Check
                          size={13}
                          aria-hidden="true"
                          style={{ flexShrink: 0, marginTop: 4, color: 'var(--burgundy)' }}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span key={`${project.id}-${tag}`} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingTop: 8 }}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--sm"
                  >
                    <Github size={13} aria-hidden="true" />
                    <span>View on GitHub</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary btn--sm"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="github-strip">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Github size={18} color="#5c162e" aria-hidden="true" />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', lineHeight: 1.1, color: 'var(--burgundy-deep)' }}>
                All repositories on GitHub
              </div>
              <div className="mono-tag">{PORTFOLIO_IDENTITY.githubHandle}</div>
            </div>
          </div>

          <a
            href={PORTFOLIO_IDENTITY.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary btn--sm"
          >
            <span>GitHub Profile</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
