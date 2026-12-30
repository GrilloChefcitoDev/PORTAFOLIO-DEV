import { useState } from 'react';
import { ChevronDown, Film, Gamepad2 } from 'lucide-react';
import { CREATIVE_JOURNEY } from '../data/experiences';
import { GrilloArcadeGame } from './GrilloArcadeGame';

const CULTURE_IDS = new Set(['palenko-banda', 'entrevinetas-2023', 'formacion-inicial-dibujo']);

export function OptionalExtras() {
  const [arcadeOpen, setArcadeOpen] = useState(false);
  const cultureItems = CREATIVE_JOURNEY.filter((m) => CULTURE_IDS.has(m.id));

  return (
    <section className="section section-alt" id="opcional" aria-labelledby="optional-heading">
      <div className="container">
        <div className="section-head" style={{ marginBottom: '1.15rem' }}>
          <div>
            <p className="kicker">CONTENIDO OPCIONAL</p>
            <h2 id="optional-heading" className="section-title" style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.8rem)' }}>
              Laboratorio interactivo y otras facetas
            </h2>
            <p className="section-lead">
              Apartado plegado por defecto para mantener la lectura ágil. Ábrelo si deseas probar un minijuego en Canvas 2D o ver experiencias culturales complementarias.
            </p>
          </div>
        </div>

        <div className="optional-stack">
          <details
            id="arcade"
            className="optional-disclosure"
            onToggle={(e) => setArcadeOpen((e.currentTarget as HTMLDetailsElement).open)}
          >
            <summary>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
                <Gamepad2 size={18} color="var(--brand)" aria-hidden="true" />
                Probar minijuego opcional — Grillo Pulse (Canvas 2D)
              </span>
              <span className="optional-summary-meta" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                Abrir / Cerrar <ChevronDown size={15} aria-hidden="true" />
              </span>
            </summary>
            <div className="optional-body">
              {arcadeOpen && <GrilloArcadeGame embedded />}
            </div>
          </details>

          <details className="optional-disclosure">
            <summary>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}>
                <Film size={18} color="var(--copper)" aria-hidden="true" />
                Otras facetas culturales y formativas (Palenko, Entre Viñetas y archivo inicial)
              </span>
              <span className="optional-summary-meta" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                Abrir / Cerrar <ChevronDown size={15} aria-hidden="true" />
              </span>
            </summary>
            <div className="optional-body">
              <div className="culture-grid">
                {cultureItems.map((item) => (
                  <article key={item.id} className="culture-card">
                    <span className="project-cat" style={{ color: 'var(--copper)' }}>
                      {item.badge} · {item.period}
                    </span>
                    <h4>{item.title}</h4>
                    <p>{item.summary}</p>
                    {item.videoSrc && (
                      <video
                        controls
                        muted
                        playsInline
                        preload="none"
                        poster={item.videoPoster}
                        aria-label={`Video real de ${item.title}`}
                      >
                        <source src={item.videoSrc} type="video/mp4" />
                      </video>
                    )}
                    {!item.videoSrc && item.image && (
                      <img
                        src={item.image}
                        alt={item.imageAlt ?? item.title}
                        loading="lazy"
                        decoding="async"
                        style={{
                          width: '100%',
                          maxHeight: '220px',
                          objectFit: 'contain',
                          borderRadius: '8px',
                          background: 'var(--surface-subtle)',
                          padding: '0.35rem',
                        }}
                      />
                    )}
                    <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{item.honestScope}</p>
                  </article>
                ))}
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
