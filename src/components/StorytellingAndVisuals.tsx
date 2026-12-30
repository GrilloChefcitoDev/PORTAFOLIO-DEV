import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { BookOpen, Box, ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import { CREATIVE_JOURNEY } from '../data/experiences';
import { MODELS_3D, VISUAL_GALLERY } from '../data/gallery';
import { statusClassName } from '../utils/statusStyle';

const ModelCanvas3D = lazy(() => import('./ModelCanvas3D'));

interface StorytellingAndVisualsProps {
  activeTab: 'galeria' | '3d';
  onTabChange: (tab: 'galeria' | '3d') => void;
  selectedModelId: string;
  onSelectModel: (id: string) => void;
}

const GAL_FILTERS = [
  { id: 'all', label: 'Todo' },
  { id: 'juegos', label: 'Capturas y UI' },
  { id: 'arte-marca', label: 'Arte y Proceso' },
  { id: '3d-foto', label: '3D y Fotografía' },
] as const;

const STORY_IDS = new Set(['microrelato-usb', 'plumasia-2025', 'serious-games-2026', 'playforchange-2025']);

export function StorytellingAndVisuals({
  activeTab,
  onTabChange,
  selectedModelId,
  onSelectModel,
}: StorytellingAndVisualsProps) {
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

  const storyMilestones = CREATIVE_JOURNEY.filter((m) => STORY_IDS.has(m.id));
  const currentModel = MODELS_3D.find((m) => m.id === selectedModelId) || MODELS_3D[0];
  const activeLightItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <section className="section" id="storytelling" aria-labelledby="story-heading">
      <div className="container">
        {/* Línea de Storytelling con evidencia real */}
        <div className="section-head">
          <div>
            <p className="kicker">STORYTELLING, NARRATIVA Y DIRECCIÓN VISUAL</p>
            <h2 id="story-heading" className="section-title">
              Narrativa aplicada a videojuegos y productos digitales
            </h2>
            <p className="section-lead">
              Más allá del código, conecto diseño de mecánicas, construcción de mundos y escritura breve para que cada experiencia tenga intención y coherencia.
            </p>
          </div>
        </div>

        <div className="story-grid">
          {storyMilestones.map((m) => (
            <article key={m.id} className="story-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="project-cat" style={{ color: 'var(--copper)' }}>
                  <BookOpen size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: '0.3rem' }} aria-hidden="true" />
                  {m.badge}
                </span>
                <span className="project-cat">{m.period}</span>
              </div>
              <h3>{m.title}</h3>
              <p>{m.summary}</p>
              {m.quote && <blockquote className="story-quote">{m.quote.text}</blockquote>}
            </article>
          ))}
        </div>

        {/* Galería Visual & Modelos 3D */}
        <div className="section-head" id="galeria" style={{ marginTop: '2.5rem' }}>
          <div>
            <p className="kicker">GALERÍA DE ARTE, PROCESO Y 3D</p>
            <h3 className="section-title" style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)' }}>
              Capturas reales, procesos escaneados y visor 3D
            </h3>
          </div>

          <div className="pills" role="tablist" aria-label="Alternar entre Galería y Modelos 3D">
            <button
              type="button"
              role="tab"
              className="pill"
              aria-selected={activeTab === 'galeria'}
              onClick={() => onTabChange('galeria')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <Images size={15} aria-hidden="true" />
              Arte y Proceso ({VISUAL_GALLERY.length})
            </button>
            <button
              type="button"
              role="tab"
              className="pill"
              aria-selected={activeTab === '3d'}
              onClick={() => onTabChange('3d')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <Box size={15} aria-hidden="true" />
              Modelos 3D ({MODELS_3D.length})
            </button>
          </div>
        </div>

        {activeTab === 'galeria' ? (
          <>
            <div className="pills" role="group" aria-label="Filtrar galería" style={{ marginBottom: '1rem' }}>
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

            <div className="gallery-grid">
              {filtered.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className="gal-card"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Ampliar ${item.title}`}
                >
                  <div className={`gal-img-wrap ${item.fit === 'contain' ? 'is-contain' : ''}`}>
                    <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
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
                <div className="viewer-frame" style={{ display: 'grid', placeItems: 'center', color: '#f3f4f6', fontFamily: 'var(--font-mono)', fontSize: '0.84rem' }}>
                  Cargando visor Three.js...
                </div>
              }
            >
              <ModelCanvas3D asset={currentModel} reducedMotion={reducedMotion} />
            </Suspense>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {MODELS_3D.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className="model-btn"
                  aria-pressed={currentModel.id === m.id}
                  onClick={() => onSelectModel(m.id)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: '0.94rem' }}>{m.title}</strong>
                    <span className={statusClassName(m.status)}>{m.status}</span>
                  </div>
                  <span style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>{m.subtitle}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                    {m.stats}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox accesible */}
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
          <div className="modal-sheet" style={{ maxWidth: '960px' }}>
            <div className="modal-head">
              <div>
                <span className="project-cat">{activeLightItem.categoryLabel}</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.12rem', margin: '0.15rem 0 0' }}>
                  {activeLightItem.title}
                </h3>
              </div>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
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
                style={{ width: '100%', maxHeight: '72vh', objectFit: 'contain', borderRadius: '10px', background: '#0d1016' }}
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
