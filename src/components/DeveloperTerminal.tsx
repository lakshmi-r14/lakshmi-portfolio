import { Terminal } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ACHIEVEMENT_CHAPTERS,
  CERTIFICATIONS,
  EXPERIENCE_ITEMS,
  PORTFOLIO_IDENTITY,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioContent';

interface DeveloperTerminalProps {
  onTriggerEasterEgg: (source: string) => void;
}

interface TerminalEntry {
  id: number;
  command: string;
  output: string;
  isTyping?: boolean;
}

const QUICK_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'education',
  'achievements',
  'experience',
  'contact',
  'clear',
];

function buildCommandOutput(raw: string): { text: string; secret?: boolean; clear?: boolean } {
  const cmd = raw.trim().toLowerCase();

  if (!cmd) return { text: '' };
  if (cmd === 'clear') return { text: '', clear: true };

  if (cmd === 'help') {
    return {
      text: [
        'Available commands:',
        '  about          — Who Lakshmi R. is',
        '  skills         — Technical & soft skills (no fake %)',
        '  projects       — Featured work & MediBlock',
        '  education      — Verified academic timeline',
        '  achievements   — Chapters 01–03 highlights',
        '  experience     — Internships & certifications',
        '  contact        — Email, phone, LinkedIn, GitHub & Resume',
        '  github         — GitHub profile link',
        '  resume         — Resume download path',
        '  clear          — Clear terminal output',
        '',
        'Hint: try typing something unexpected... (e.g. "secret")',
      ].join('\n'),
    };
  }

  if (cmd === 'about' || cmd === 'whoami') {
    return {
      text: [
        `${PORTFOLIO_IDENTITY.fullName} — ${PORTFOLIO_IDENTITY.roleLine}`,
        `Location: ${PORTFOLIO_IDENTITY.location}`,
        '',
        PORTFOLIO_IDENTITY.intro,
        '',
        `"${PORTFOLIO_IDENTITY.tagline}"`,
      ].join('\n'),
    };
  }

  if (cmd === 'skills') {
    const lines = SKILL_GROUPS.map(
      (g) => `  [${g.code}] ${g.title}: ${g.items.map((i) => i.name).join(', ')}`
    );
    return {
      text: ['Verified Skills & Languages:', ...lines].join('\n'),
    };
  }

  if (cmd === 'projects') {
    const lines = PROJECTS.map(
      (p) =>
        `  [${p.index}] ${p.title}\n      ${p.category}\n      GitHub: ${p.githubUrl}`
    );
    return {
      text: ['Published Projects:', ...lines].join('\n'),
    };
  }

  if (cmd === 'education') {
    return {
      text: [
        'Academic Timeline:',
        '  • MCA (2026–2028) — Rajagiri College of Social Sciences, Kochi',
        '    First Year · First Semester Class Representative',
        '  • BCA (2023–2026) — St. Joseph’s College (Autonomous), Devagiri, Kozhikode',
        '    Fourth Rank · 8.79 / 10 CGPA',
        '  • Higher Secondary — Ideal English HSS, Kadakkassery (Science)',
        '    Kerala State Board · 97.8%',
        '  • 10th Standard — Bhavan’s Vikas Vidyalaya, Ponnani, Nadakkavu',
        '    School Captain',
      ].join('\n'),
    };
  }

  if (cmd === 'achievements') {
    const lines: string[] = [];
    for (const ch of ACHIEVEMENT_CHAPTERS) {
      lines.push(`${ch.chapterNumber}: ${ch.title}`);
      for (const m of ch.milestones) {
        lines.push(`  - ${m.title}`);
      }
    }
    return { text: lines.join('\n') };
  }

  if (cmd === 'experience') {
    const expLines = EXPERIENCE_ITEMS.map(
      (e) =>
        `  • ${e.company} — ${e.role}\n    ${e.storyIntro}${
          e.linkedinPostUrl ? `\n    LinkedIn Post: ${e.linkedinPostUrl}` : ''
        }${e.certificateUrl ? `\n    Certificate: ${e.certificateUrl}` : ''}`
    );
    const certLines = CERTIFICATIONS.map((c) => `  • ${c.title} (${c.category})`);
    return {
      text: ['Internships:', ...expLines, '', 'Certifications:', ...certLines].join('\n'),
    };
  }

  if (cmd === 'contact') {
    return {
      text: [
        `Email:    ${PORTFOLIO_IDENTITY.email}`,
        `Phone:    ${PORTFOLIO_IDENTITY.phone}`,
        `Location: ${PORTFOLIO_IDENTITY.location}`,
        `LinkedIn: ${PORTFOLIO_IDENTITY.linkedinUrl}`,
        `GitHub:   ${PORTFOLIO_IDENTITY.githubUrl}`,
        `Resume:   ${PORTFOLIO_IDENTITY.resumePdfUrl}`,
      ].join('\n'),
    };
  }

  if (cmd === 'github') {
    return {
      text: `GitHub Profile: ${PORTFOLIO_IDENTITY.githubUrl}\nScroll to Projects or click "GitHub" in the Hero/Contact section to visit.`,
    };
  }

  if (cmd === 'resume') {
    return {
      text: `Resume File: ${PORTFOLIO_IDENTITY.resumePdfUrl}\nClick "Download Resume" in the Hero or Contact section to save the PDF.`,
    };
  }

  if (cmd === 'ls') {
    return {
      text: 'about.md   education.md   story_chapters/   skills.json   mediblock/   experience.log   contact.sh   .secret',
    };
  }

  if (cmd === 'date') {
    return { text: new Date().toString() };
  }

  if (cmd === 'coffee' || cmd === 'chai') {
    return {
      text: 'Brewing warm Kerala filter coffee... Done. Curiosity level: 100%. Ready to ship.',
    };
  }

  if (
    cmd === 'secret' ||
    cmd === '.secret' ||
    cmd === 'cat .secret' ||
    cmd === 'sudo hire lakshmi' ||
    cmd === 'matrix' ||
    cmd === 'easteregg' ||
    cmd === 'pixel'
  ) {
    return {
      text: 'ACCESS GRANTED — Unlocking hidden personal message...',
      secret: true,
    };
  }

  return {
    text: `Command not found: "${raw}". Type "help" to see available commands.`,
  };
}

export function DeveloperTerminal({ onTriggerEasterEgg }: DeveloperTerminalProps) {
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 0,
      command: 'welcome',
      output: [
        `lakshmi-portfolio v2.0 — Interactive Developer Terminal`,
        `Type "help" or click any command chip below to explore.`,
      ].join('\n'),
    },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);
  const typingTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (typingTimer.current) window.clearInterval(typingTimer.current);
    };
  }, []);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [entries]);

  const runCommand = useCallback(
    (rawCmd: string) => {
      const cleaned = rawCmd.trim();
      if (!cleaned) return;

      const result = buildCommandOutput(cleaned);
      setHistory((prev) => [cleaned, ...prev.slice(0, 24)]);
      setHistoryIdx(-1);
      setInput('');

      if (result.clear) {
        if (typingTimer.current) window.clearInterval(typingTimer.current);
        setEntries([]);
        return;
      }

      const id = nextId.current++;
      const fullText = result.text;

      // Short typing animation for authentic feel
      if (typingTimer.current) window.clearInterval(typingTimer.current);
      setEntries((prev) => [...prev, { id, command: cleaned, output: '', isTyping: true }]);

      let cursor = 0;
      const step = Math.max(4, Math.ceil(fullText.length / 26));
      typingTimer.current = window.setInterval(() => {
        cursor = Math.min(fullText.length, cursor + step);
        const slice = fullText.slice(0, cursor);
        setEntries((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, output: slice, isTyping: cursor < fullText.length } : item
          )
        );
        if (cursor >= fullText.length) {
          if (typingTimer.current) window.clearInterval(typingTimer.current);
          if (result.secret) {
            window.setTimeout(() => onTriggerEasterEgg(`terminal:${cleaned}`), 320);
          }
        }
      }, 18);
    },
    [onTriggerEasterEgg]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
        return;
      }
      const next = historyIdx - 1;
      setHistoryIdx(next);
      setInput(history[next]);
    }
  };

  return (
    <section id="terminal" className="section" aria-labelledby="terminal-heading">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-index">Interactive Console</span>
            <h2 id="terminal-heading" className="section-title">
              Ask the <em>terminal.</em>
            </h2>
          </div>
          <p className="section-lead">
            A minimal command-line window into my journey. Type commands directly, use ↑ / ↓ for
            history, or tap a shortcut chip below.
          </p>
        </div>

        <div
          className="terminal-shell"
          onClick={() => inputRef.current?.focus({ preventScroll: true })}
        >
          <div className="terminal-bar">
            <div className="terminal-dots" aria-hidden="true">
              <span className="terminal-dot" />
              <span className="terminal-dot" />
              <span className="terminal-dot" />
            </div>
            <span className="mono-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#f6efe6' }}>
              <Terminal size={12} aria-hidden="true" />
              lakshmi@portfolio:~
            </span>
            <span className="mono-tag" style={{ color: '#dfc19e' }}>
              zsh
            </span>
          </div>

          <div className="terminal-chips" role="group" aria-label="Quick terminal commands">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                className="terminal-chip"
                onClick={(e) => {
                  e.stopPropagation();
                  runCommand(cmd);
                }}
              >
                {cmd}
              </button>
            ))}
          </div>

          <div ref={bodyRef} className="terminal-body" aria-live="polite">
            {entries.length === 0 && (
              <p className="mono-tag" style={{ margin: 0, color: 'var(--ink-dim)' }}>
                Terminal cleared. Type &quot;help&quot; to begin again.
              </p>
            )}
            {entries.map((entry) => (
              <div key={entry.id} className="terminal-entry">
                <div className="terminal-cmd">
                  <span className="terminal-prompt">lakshmi@portfolio:~$</span>
                  <span>{entry.command}</span>
                </div>
                <pre className="terminal-out">
                  {entry.output}
                  {entry.isTyping && <span className="terminal-cursor" aria-hidden="true" />}
                </pre>
              </div>
            ))}
          </div>

          <form
            className="terminal-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
            }}
          >
            <label htmlFor="portfolio-terminal-input" className="terminal-prompt" style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }}>
              lakshmi@portfolio:~$
            </label>
            <input
              id="portfolio-terminal-input"
              ref={inputRef}
              type="text"
              className="terminal-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type help, about, skills, secret..."
              autoComplete="off"
              spellCheck={false}
            />
            {!input && <span className="terminal-cursor" aria-hidden="true" />}
          </form>
        </div>
      </div>
    </section>
  );
}
