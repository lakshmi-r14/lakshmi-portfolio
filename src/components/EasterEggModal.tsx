import { Sparkles, X } from 'lucide-react';
import { useEffect } from 'react';

interface EasterEggModalProps {
  open: boolean;
  source: string;
  onClose: () => void;
}

export function EasterEggModal({ open, source, onClose }: EasterEggModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="easter-egg-title"
      onClick={onClose}
    >
      <div
        className="modal-card"
        style={{ textAlign: 'center', maxWidth: 440 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close secret note"
        >
          <X size={16} />
        </button>

        <span
          className="status-badge status-badge--inverted"
          style={{ marginBottom: 14 }}
        >
          <Sparkles size={11} aria-hidden="true" />
          Secret Unlocked
        </span>

        <h3
          id="easter-egg-title"
          style={{
            margin: '0 0 10px',
            fontFamily: 'var(--font-display)',
            fontSize: '2.1rem',
            fontWeight: 400,
            color: 'var(--burgundy-deep)',
            lineHeight: 1.04,
          }}
        >
          You found the hidden note.
        </h3>

        <p
          style={{
            margin: '0 0 12px',
            fontFamily: 'var(--font-editorial)',
            fontSize: '1.16rem',
            lineHeight: 1.54,
            color: 'var(--ink-soft)',
          }}
        >
          “Curious minds always click one button further. Thank you for exploring beyond the
          surface — still learning, still building, always exploring.”
        </p>

        <p className="mono-tag" style={{ margin: '0 0 18px', color: 'var(--ink-dim)' }}>
          Unlocked via: {source}
        </p>

        <button type="button" className="btn btn--primary btn--sm" onClick={onClose}>
          Back to Portfolio
        </button>
      </div>
    </div>
  );
}
