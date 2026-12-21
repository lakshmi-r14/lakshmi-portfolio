import { Menu, Terminal, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, PORTFOLIO_IDENTITY, type SectionId } from '../data/portfolioContent';

interface NavbarProps {
  activeSection: SectionId;
  isScrolled: boolean;
  onNavigate: (id: SectionId) => void;
  onTriggerEasterEgg: (source: string) => void;
}

export function Navbar({
  activeSection,
  isScrolled,
  onNavigate,
  onTriggerEasterEgg,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const logoClicks = useRef<number[]>([]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(id);
  };

  const handleBrandClick = () => {
    const now = Date.now();
    logoClicks.current = [...logoClicks.current.filter((t) => now - t < 1600), now];
    if (logoClicks.current.length >= 5) {
      logoClicks.current = [];
      onTriggerEasterEgg('5× logo click');
      return;
    }
    setMenuOpen(false);
    onNavigate('hero');
  };

  return (
    <header className={`site-nav ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container site-nav__inner">
        <button
          type="button"
          className="brand-mark"
          onClick={handleBrandClick}
          aria-label="Lakshmi R. — Back to top"
          title="Tip: try clicking 5 times fast"
        >
          <span className="brand-mark__square" aria-hidden="true">
            LR
          </span>
          <span>{PORTFOLIO_IDENTITY.brandName}</span>
        </button>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    <span className="nav-link__idx" aria-hidden="true">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-cli-btn"
            onClick={() => {
              setMenuOpen(false);
              onNavigate('terminal');
            }}
            aria-label="Jump to interactive developer terminal"
          >
            <Terminal size={13} aria-hidden="true" />
            <span>CLI</span>
          </button>

          <button
            type="button"
            className="nav-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div className="site-nav__progress" style={{ width: `${scrollPct}%` }} aria-hidden="true" />

      <div id="mobile-nav-drawer" className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={activeSection === item.id ? 'true' : undefined}
              >
                <span>{item.label}</span>
                <span className="mono-tag">{item.index}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
