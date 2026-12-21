import { Award, BadgeCheck, Check, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCE_ITEMS } from '../data/portfolioContent';

export function ExperienceSection() {
  return (
    <section id="experience" className="section section--alt" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-index">04 / Experience &amp; Credentials</span>
            <h2 id="experience-heading" className="section-title">
              Beyond the <em>classroom.</em>
            </h2>
          </div>
          <p className="section-lead">
            Real-world internships that strengthened communication, recruitment coordination, and
            written storytelling — paired with foundational technical certifications.
          </p>
        </div>

        <div className="exp-timeline">
          {EXPERIENCE_ITEMS.map((exp) => (
            <article key={exp.id} className="exp-row">
              <div className="exp-row__meta">
                <span className="exp-row__idx">{exp.index}</span>
                <span className="mono-tag">{exp.periodNote}</span>
                <span className="mono-tag" style={{ color: 'var(--ink-dim)' }}>
                  {exp.badge}
                </span>
              </div>

              <div>
                <h3 className="exp-row__company">{exp.company}</h3>
                <p className="exp-row__role">{exp.role}</p>
                <p className="exp-row__intro">“{exp.storyIntro}”</p>

                <ul className="clean-bullets">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={`${exp.id}-b-${idx}`}>
                      <Check
                        size={14}
                        aria-hidden="true"
                        style={{ flexShrink: 0, marginTop: 4, color: 'var(--burgundy)' }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {(exp.certificateUrl || exp.linkedinPostUrl) && (
                  <div className="exp-row__actions">
                    {exp.certificateUrl && (
                      <a
                        href={exp.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--secondary btn--sm"
                      >
                        <Award size={13} aria-hidden="true" />
                        <span>{exp.certificateLabel ?? 'View Certificate'}</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    )}
                    {exp.linkedinPostUrl && (
                      <a
                        href={exp.linkedinPostUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--primary btn--sm"
                      >
                        <span>{exp.linkedinPostLabel ?? 'View LinkedIn Post'}</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="cert-ledger" aria-label="Certifications">
          <div className="cert-ledger__head">
            <span
              className="mono-tag"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--burgundy)' }}
            >
              <BadgeCheck size={14} aria-hidden="true" />
              Verified Certifications
            </span>
            <span className="mono-tag">{CERTIFICATIONS.length} completed</span>
          </div>

          {CERTIFICATIONS.map((cert) => (
            <div key={cert.id} className="cert-row">
              <span className="mono-tag">{cert.index}</span>
              <h3 className="cert-row__title">{cert.title}</h3>
              <p className="cert-row__story">{cert.story}</p>
              <span className="status-badge cert-row__tag">{cert.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
