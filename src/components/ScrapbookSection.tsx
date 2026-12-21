import { Maximize2, RotateCcw } from 'lucide-react';
import { useRef, useState } from 'react';
import {
  SCRAPBOOK_FOLDERS,
  SCRAPBOOK_POLAROIDS,
  type PolaroidItem,
  type ScrapbookFolderId,
} from '../data/portfolioContent';

interface ScrapbookSectionProps {
  onOpenLightbox: (item: PolaroidItem) => void;
}

interface Offset {
  x: number;
  y: number;
}

export function ScrapbookSection({ onOpenLightbox }: ScrapbookSectionProps) {
  const [activeFolderId, setActiveFolderId] = useState<ScrapbookFolderId>('all');
  const [offsets, setOffsets] = useState<Record<string, Offset>>({});

  const dragState = useRef<{
    id: string;
    startX: number;
    startY: number;
    baseX: number;
    baseY: number;
    moved: boolean;
  } | null>(null);

  const visibleMemories =
    activeFolderId === 'all'
      ? SCRAPBOOK_POLAROIDS
      : SCRAPBOOK_POLAROIDS.filter((item) => item.folderId === activeFolderId);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>, id: string) => {
    const base = offsets[id] ?? { x: 0, y: 0 };
    dragState.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      baseX: base.x,
      baseY: base.y,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>, id: string) => {
    const state = dragState.current;
    if (!state || state.id !== id) return;
    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) state.moved = true;
    setOffsets((prev) => ({
      ...prev,
      [id]: { x: state.baseX + dx, y: state.baseY + dy },
    }));
  };

  const handlePointerUp = (item: PolaroidItem) => {
    const state = dragState.current;
    dragState.current = null;
    if (state && !state.moved) {
      onOpenLightbox(item);
    }
  };

  return (
    <section
      id="scrapbook"
      className="section section--burgundy"
      aria-labelledby="scrapbook-heading"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-index">07 / Personal Archive</span>
            <h2 id="scrapbook-heading" className="section-title">
              Memory Desk &amp; <em>Scrapbook.</em>
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
            <p className="section-lead" style={{ justifySelf: 'start' }}>
              A quiet personal corner kept separate from the technical portfolio — filter by
              chapter, drag frames around, or tap to read the note behind each photo.
            </p>
            <button
              type="button"
              className="btn btn--light btn--sm"
              onClick={() => setOffsets({})}
            >
              <RotateCcw size={12} aria-hidden="true" />
              <span>Tidy Desk</span>
            </button>
          </div>
        </div>

        <div className="folder-bar" role="tablist" aria-label="Memory filters">
          {SCRAPBOOK_FOLDERS.map((folder) => {
            const isActive = folder.id === activeFolderId;
            return (
              <button
                key={folder.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`folder-chip ${isActive ? 'active' : ''}`}
                onClick={() => {
                  setActiveFolderId(folder.id);
                  setOffsets({});
                }}
              >
                {folder.label}
              </button>
            );
          })}
        </div>

        <div className="scrapbook-desk">
          <div className="scrapbook-wall">
            {visibleMemories.map((item) => {
              const offset = offsets[item.id] ?? { x: 0, y: 0 };
              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  className="polaroid-card"
                  style={{
                    transform: `translate(${offset.x}px, ${offset.y}px) rotate(${item.tiltDeg}deg)`,
                  }}
                  onPointerDown={(e) => handlePointerDown(e, item.id)}
                  onPointerMove={(e) => handlePointerMove(e, item.id)}
                  onPointerUp={() => handlePointerUp(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenLightbox(item);
                    }
                  }}
                  aria-label={`${item.caption} — drag or press Enter to read`}
                >
                  <span
                    className="polaroid-card__tape"
                    style={{ transform: `rotate(${item.tapeAngle}deg)` }}
                    aria-hidden="true"
                  />
                  <div className="polaroid-card__frame">
                    {item.imageSrc && (
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt ?? item.caption}
                        className="polaroid-card__img"
                        draggable={false}
                      />
                    )}
                    <span className="polaroid-card__badge" aria-hidden="true">
                      <Maximize2 size={10} />
                    </span>
                  </div>
                  <div className="polaroid-card__caption">
                    <span className="polaroid-card__hand">{item.caption}</span>
                    <span className="polaroid-card__date">{item.dateLabel}</span>
                  </div>
                  <span className="polaroid-card__tag">{item.tag}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
