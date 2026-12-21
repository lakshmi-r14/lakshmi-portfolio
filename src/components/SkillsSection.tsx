import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import { SKILL_GROUPS, type SkillGroup } from '../data/portfolioContent';

export function SkillsSection() {
  const [activeGroupId, setActiveGroupId] = useState<SkillGroup['id']>('programming-web');
  const activeGroup = SKILL_GROUPS.find((g) => g.id === activeGroupId) ?? SKILL_GROUPS[0];
  const [selectedSkillName, setSelectedSkillName] = useState<string>(activeGroup.items[0].name);

  const selectedSkill =
    activeGroup.items.find((item) => item.name === selectedSkillName) ?? activeGroup.items[0];

  const handleGroupChange = (group: SkillGroup) => {
    setActiveGroupId(group.id);
    setSelectedSkillName(group.items[0].name);
  };

  return (
    <section id="skills" className="section section--pattern" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-index">05 / Skills</span>
            <h2 id="skills-heading" className="section-title">
              Skills &amp; <em>craft.</em>
            </h2>
          </div>
          <p className="section-lead">
            No arbitrary percentages or progress bars — select a category and hover or tap any tile
            to explore where each skill lives in my story.
          </p>
        </div>

        <div className="skills-tabs" role="tablist" aria-label="Skill categories">
          {SKILL_GROUPS.map((group) => {
            const isActive = group.id === activeGroup.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`skills-tab ${isActive ? 'active' : ''}`}
                onClick={() => handleGroupChange(group)}
              >
                <span style={{ opacity: 0.55 }}>{group.code}</span>
                <span>{group.shortTab}</span>
              </button>
            );
          })}
        </div>

        <div className="skills-layout">
          <div>
            <p
              style={{
                margin: '0 0 18px',
                fontFamily: 'var(--font-editorial)',
                fontStyle: 'italic',
                fontSize: '1.18rem',
                color: 'var(--ink-muted)',
              }}
            >
              {activeGroup.description}
            </p>

            <div className="skills-grid">
              {activeGroup.items.map((item) => {
                const isSelected = item.name === selectedSkill.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    className={`skill-card ${isSelected ? 'active' : ''}`}
                    onClick={() => setSelectedSkillName(item.name)}
                    onMouseEnter={() => setSelectedSkillName(item.name)}
                    aria-pressed={isSelected}
                  >
                    <div className="skill-card__top">
                      <span className="skill-card__cat">{item.categoryTag}</span>
                      <span className="skill-card__dot" aria-hidden="true" />
                    </div>
                    <span className="skill-card__name">{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <aside className="skill-inspector" aria-live="polite">
            <div>
              <span
                className="mono-tag"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                <Sparkles size={12} aria-hidden="true" />
                {activeGroup.code} · {activeGroup.title}
              </span>
              <h3 className="skill-inspector__title">{selectedSkill.name}</h3>
              <span className="status-badge">{selectedSkill.categoryTag}</span>
              <p className="skill-inspector__story">“{selectedSkill.story}”</p>
            </div>

            <div className="skill-inspector__foot">
              <span className="mono-tag" style={{ color: 'var(--ink-dim)' }}>
                Applied In
              </span>
              <span style={{ fontSize: '0.9rem', color: 'var(--burgundy-deep)', fontWeight: 500 }}>
                {selectedSkill.usedIn}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
