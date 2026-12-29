import { useEffect, useRef, useState } from 'react';
import { Expand, Film, Quote, Sparkles, X } from 'lucide-react';
import { CREATIVE_JOURNEY, JOURNEY_FILTERS, type JourneyDiscipline, type JourneyMilestone } from '../data/experiences';

interface CreativeJourneyProps {
  onVideoPlay?: () => void;
}

export function CreativeJourney({ onVideoPlay }: CreativeJourneyProps) {
  const [filter, setFilter] = useState<JourneyDiscipline>('todos');
  const [previewItem, setPreviewItem] = useState<JourneyMilestone | null>(null);
  const closePreviewRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!previewItem) return;
    closePreviewRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [previewItem]);

  const items =
    filter === 'todos'
      ? CREATIVE_JOURNEY
      : CREATIVE_JOURNEY.filter((m) => m.discipline === filter);

  return (
    <section className="section section-subtle" id="trayectoria" aria-labelledby="journey-heading">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <p className="kicker">03 / TRAYECTORIA &amp; OTRAS EXPERIENCIAS CREATIVAS</p>
            <h2 id="journey-heading" className="section-title">
              Narrativa, comunidad, música y procesos reales
            </h2>
          </div>

          <div className="pills" role="group" aria-label="Filtrar experiencias creativas" style={{ marginBottom: 0 }}>
            {JOURNEY_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className="pill"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="timeline-track">
          {items.map((item, idx) => (
            <article
              key={item.id}
              className="timeline-card spotlight-card card-enter"
              style={{ ['--stagger' as string]: `${Math.min(idx * 50, 240)}ms` }}
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
              }}
            >
              <div className="timeline-node" aria-hidden="true">
                <span />
              </div>

              <div className="timeline-content">
                <div className="timeline-meta">
                  <span className="timeline-badge">{item.badge}</span>
                  <span className="timeline-period">{item.period}</span>
                </div>

                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-org">{item.organization}</p>
                <p className="timeline-summary">{item.summary}</p>

                {item.quote && (
                  <blockquote className="timeline-quote">
                    <span className="timeline-quote-label">
                      <Quote size={13} aria-hidden="true" />
                      {item.quote.label}
                    </span>
                    <p>{item.quote.text}</p>
                  </blockquote>
                )}

                <p className="timeline-honesty">
                  <Sparkles size={13} aria-hidden="true" />
                  <span>{item.honestScope}</span>
                </p>

                <ul className="tag-list" aria-label="Competencias transferibles">
                  {item.transferableValue.map((v) => (
                    <li key={v} className="tag">
                      {v}
                    </li>
                  ))}
                </ul>
              </div>

              {(item.videoSrc || item.image) && (
                <div className="timeline-media">
                  {item.videoSrc ? (
                    <div className="timeline-video-wrap">
                      <video
                        controls
                        muted
                        playsInline
                        preload="metadata"
                        poster={item.videoPoster}
                        onPlay={() => onVideoPlay?.()}
                        aria-label={`Video real de ${item.title}`}
                      >
                        <source src={item.videoSrc} type="video/mp4" />
                      </video>
                      <span className="timeline-media-caption">
                        <Film size={13} aria-hidden="true" />
                        Clip real (29 s · silenciado por defecto; activa el audio del video si lo deseas)
                      </span>
                    </div>
                  ) : (
                    item.image && (
                      <button
                        type="button"
                        className="timeline-img-btn"
                        onClick={() => setPreviewItem(item)}
                        aria-label={`Ampliar evidencia visual de ${item.title}`}
                      >
                        <img
                          src={item.image}
                          alt={item.imageAlt ?? item.title}
                          decoding="async"
                          style={item.imageFit === 'contain' ? { objectFit: 'contain' } : undefined}
                        />
                        <span className="timeline-zoom-chip">
                          <Expand size={13} aria-hidden="true" />
                          Ver pieza
                        </span>
                      </button>
                    )
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      {previewItem && previewItem.image && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewItem(null);
          }}
        >
          <div className="modal-sheet" style={{ maxWidth: '980px' }}>
            <div className="modal-head">
              <div>
                <span className="project-cat">
                  {previewItem.badge} · {previewItem.period}
                </span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', margin: '0.15rem 0 0' }}>
                  {previewItem.title}
                </h3>
              </div>
              <button
                ref={closePreviewRef}
                type="button"
                className="icon-btn"
                onClick={() => setPreviewItem(null)}
                aria-label="Cerrar vista previa"
              >
                <X size={18} aria-hidden="true" />
                <span>Cerrar</span>
              </button>
            </div>
            <div className="modal-body" style={{ padding: '1rem' }}>
              <img
                src={previewItem.image}
                alt={previewItem.imageAlt ?? previewItem.title}
                style={{ width: '100%', maxHeight: '72vh', objectFit: 'contain', borderRadius: '10px', background: '#0e110e' }}
              />
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)', textAlign: 'center' }}>
                {previewItem.honestScope}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
