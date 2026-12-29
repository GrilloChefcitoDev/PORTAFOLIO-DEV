import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Box, ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import { MODELS_3D, VISUAL_GALLERY } from '../data/gallery';
import { statusClassName } from '../utils/statusStyle';

const ModelCanvas3D = lazy(() => import('./ModelCanvas3D'));

interface VisualGalleryProps {
  activeTab: 'galeria' | '3d';
  onTabChange: (tab: 'galeria' | '3d') => void;
  selectedModelId: string;
  onSelectModel: (id: string) => void;
}

const GAL_FILTERS = [
  { id: 'all', label: 'Todo' },
  { id: 'juegos', label: 'Juegos y Capturas' },
  { id: 'arte-marca', label: 'Arte 2D y Marca' },
  { id: '3d-foto', label: 'Modelado 3D y Foto' },
] as const;

export function VisualGallery({
  activeTab,
  onTabChange,
  selectedModelId,
  onSelectModel,
}: VisualGalleryProps) {
  const [cat, setCat] = useState<'all' | 'juegos' | 'arte-marca' | '3d-foto'>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const closeLightRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const filtered =
    cat === 'all' ? VISUAL_GALLERY : VISUAL_GALLERY.filter((item) => item.category === cat);

  useEffect(() => {
    if (lightboxIdx === null) return;
    closeLightRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, filtered.length]);

  const currentModel = MODELS_3D.find((m) => m.id === selectedModelId) || MODELS_3D[0];
  const activeLightItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <section className="section" id="galeria" aria-labelledby="gallery-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="kicker">02 / GALERÍA VISUAL &amp; MODELOS 3D</p>
            <h2 id="gallery-heading" className="section-title">
              Capturas, arte original, proceso y 3D en vivo
            </h2>
          </div>

          <div className="pills" role="tablist" aria-label="Cambiar entre Galería Visual y Modelos 3D" style={{ marginBottom: 0 }}>
            <button
              type="button"
              role="tab"
              className="pill"
              aria-selected={activeTab === 'galeria'}
              onClick={() => onTabChange('galeria')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Images size={15} aria-hidden="true" />
              Galería Visual ({VISUAL_GALLERY.length})
            </button>
            <button
              type="button"
              role="tab"
              className="pill"
              aria-selected={activeTab === '3d'}
              onClick={() => onTabChange('3d')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Box size={15} aria-hidden="true" />
              Modelos 3D ({MODELS_3D.length})
            </button>
          </div>
        </div>

        {activeTab === 'galeria' ? (
          <>
            <div className="pills" role="group" aria-label="Filtrar galería visual">
              {GAL_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className="pill"
                  aria-pressed={cat === f.id}
                  onClick={() => {
                    setCat(f.id);
                    setLightboxIdx(null);
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="gallery-mosaic">
              {filtered.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`gal-card ${item.wide ? 'wide' : ''}`}
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Ampliar ${item.title}`}
                >
                  <div className="gal-img-wrap" style={item.fit === 'contain' ? { background: 'var(--surface-subtle)' } : undefined}>
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      style={item.fit === 'contain' ? { objectFit: 'contain', padding: '0.45rem' } : undefined}
                    />
                  </div>
                  <div className="gal-meta">
                    <strong>{item.title}</strong>
                    <span>{item.categoryLabel}</span>
                  </div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div id="visor-3d" className="viewer-shell">
            <Suspense
              fallback={
                <div className="viewer-frame" style={{ display: 'grid', placeItems: 'center', color: '#f3f5f2', fontFamily: 'var(--font-mono)', fontSize: '0.84rem' }}>
                  Cargando visor Three.js...
                </div>
              }
            >
              <ModelCanvas3D asset={currentModel} reducedMotion={reducedMotion} />
            </Suspense>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {MODELS_3D.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className="model-btn"
                  aria-pressed={currentModel.id === m.id}
                  onClick={() => onSelectModel(m.id)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: '0.96rem' }}>{m.title}</strong>
                    <span className={statusClassName(m.status)}>{m.status}</span>
                  </div>
                  <span style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>{m.subtitle}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                    {m.stats}
                  </span>
                </button>
              ))}

              <div className="detail-box">
                <h4>Origen verificado</h4>
                <p style={{ fontSize: '0.84rem', marginBottom: '0.35rem' }}>{currentModel.originNote}</p>
                <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', wordBreak: 'break-all' }}>
                  {currentModel.sourceFile}
                </code>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Editorial Lightbox */}
      {activeLightItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <div className="modal-sheet" style={{ maxWidth: '1040px' }}>
            <div className="modal-head">
              <div>
                <span className="project-cat">{activeLightItem.categoryLabel}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', margin: '0.15rem 0 0' }}>
                  {activeLightItem.title}
                </h3>
              </div>
              <div style={{ display: 'flex', gap: '0.45rem' }}>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Anterior"
                  onClick={() => setLightboxIdx((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length))}
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Siguiente"
                  onClick={() => setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length))}
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
                <button ref={closeLightRef} type="button" className="icon-btn" aria-label="Cerrar galería" onClick={() => setLightboxIdx(null)}>
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="modal-body" style={{ padding: '1rem' }}>
              <img
                src={activeLightItem.src}
                alt={activeLightItem.alt}
                style={{ width: '100%', maxHeight: '72vh', objectFit: 'contain', borderRadius: '10px', background: '#101513' }}
              />
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)', textAlign: 'center' }}>
                {activeLightItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
