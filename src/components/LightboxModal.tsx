import { MapPin, X } from 'lucide-react';
import { useEffect } from 'react';
import { type PolaroidItem } from '../data/portfolioContent';

interface LightboxModalProps {
  item: PolaroidItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close memory preview"
        >
          <X size={16} />
        </button>

        <span className="mono-tag">
          {item.tag} · {item.dateLabel}
        </span>
        <h3
          id="lightbox-title"
          style={{
            margin: '8px 0 8px',
            fontFamily: 'var(--font-display)',
            fontSize: '2.05rem',
            fontWeight: 400,
            lineHeight: 1.04,
            color: 'var(--burgundy-deep)',
          }}
        >
          {item.caption}
        </h3>
        <p
          style={{
            margin: '0 0 8px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12.5,
            color: 'var(--ink-muted)',
          }}
        >
          <MapPin size={13} aria-hidden="true" />
          <span>{item.place}</span>
        </p>

        {item.imageSrc && (
          <div className="modal-img-wrap">
            <img
              src={item.imageSrc}
              alt={item.imageAlt ?? item.caption}
              className="modal-img"
            />
          </div>
        )}

        <p
          style={{
            margin: '16px 0 8px',
            fontFamily: 'var(--font-editorial)',
            fontSize: '1.22rem',
            lineHeight: 1.6,
            color: 'var(--ink-soft)',
          }}
        >
          {item.story}
        </p>
        <p style={{ margin: 0, fontSize: 12, color: 'var(--ink-dim)', fontStyle: 'italic' }}>
          {item.note}
        </p>
      </div>
    </div>
  );
}
