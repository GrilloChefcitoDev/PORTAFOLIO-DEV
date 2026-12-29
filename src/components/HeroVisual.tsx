import { ArrowDownRight, Download, ExternalLink, Gamepad2 } from 'lucide-react';
import { BRAND_ASSETS } from '../assets/brand/brandConfig';
import { PROFILE } from '../data/profile';
import { FEATURED_PROJECTS } from '../data/projects';
import type { PortfolioProject } from '../types/studio';
import { StudioHeroBackdrop } from './StudioHeroBackdrop';

interface HeroVisualProps {
  theme: 'light' | 'dark';
  onOpenProject: (project: PortfolioProject) => void;
}

export function HeroVisual({ theme, onOpenProject }: HeroVisualProps) {
  const emo = FEATURED_PROJECTS.find((p) => p.slug === 'emo-shift-travel') ?? FEATURED_PROJECTS[0];
  const chest = FEATURED_PROJECTS.find((p) => p.slug === 'chestgoal-gambit') ?? FEATURED_PROJECTS[1];
  const flex = FEATURED_PROJECTS.find((p) => p.slug === 'flextech-prototype') ?? FEATURED_PROJECTS[2];
  const jam = FEATURED_PROJECTS.find((p) => p.slug === 'cali-game-jam') ?? FEATURED_PROJECTS[3];

  const handleTileTilt = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.setProperty('--rx', `${(-y * 5.5).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--ry', `${(x * 5.5).toFixed(2)}deg`);
  };

  const resetTileTilt = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-heading">
      <StudioHeroBackdrop theme={theme} />

      <div className="container hero-z">
        <div className="hero-layout">
          <div className="hero-copy">
            <p className="hero-badge">
              <i aria-hidden="true" />
              {PROFILE.eyebrow}
            </p>

            {/* Identidad oficial de Grillos Studios (emblema oficial sin duplicación) */}
            <div className="hero-brand-bar">
              <img
                src={BRAND_ASSETS.originalEmblem}
                alt="Emblema oficial de Grillos Studios"
                className="hero-emblem-official"
                width={58}
                height={58}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.1rem' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.18rem', letterSpacing: '0.03em', lineHeight: 1.05 }}>
                  GRILLOS <span style={{ color: 'var(--brand)' }}>STUDIOS</span>
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', letterSpacing: '0.12em', color: 'var(--ink-muted)' }}>
                  ESTUDIO CREATIVO · JHON DIDIER URBANO
                </span>
              </div>
            </div>

            <h1 id="hero-heading" className="hero-h1">
              {PROFILE.headlineStart} <span>{PROFILE.headlineAccent}</span> {PROFILE.headlineEnd}
            </h1>

            <p className="hero-lead">{PROFILE.lead}</p>

            <div className="hero-actions">
              <a href="#proyectos" className="btn btn-primary">
                Explorar Proyectos
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>
              <a href="#contacto" className="btn btn-secondary">
                <Download size={16} aria-hidden="true" />
                Descargar CV (PDF)
              </a>
              <a href="#arcade" className="btn btn-ghost btn-arcade-cta">
                <Gamepad2 size={15} aria-hidden="true" />
                Probar Minijuego
              </a>
            </div>

            <div className="hero-links-strip" aria-label="Perfiles públicos verificados">
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                GitHub <ExternalLink size={12} aria-hidden="true" />
              </a>
              <span aria-hidden="true">·</span>
              <a href={PROFILE.itchio} target="_blank" rel="noopener noreferrer">
                itch.io <ExternalLink size={12} aria-hidden="true" />
              </a>
              <span aria-hidden="true">·</span>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ExternalLink size={12} aria-hidden="true" />
              </a>
              <span aria-hidden="true">·</span>
              <a href={PROFILE.vercel} target="_blank" rel="noopener noreferrer">
                Vercel <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>

            <div className="hero-proof-bar" aria-label="Hitos verificados">
              {PROFILE.proofStats.map((s) => (
                <div key={s.label} className="proof-stat">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mosaico Editorial Bento 100 % real con sutil inclinación 3D al pasar el cursor */}
          <div className="hero-mosaic hero-mosaic-4" aria-label="Muestra inmediata de proyectos reales">
            <button
              type="button"
              className="mosaic-tile mosaic-featured"
              onClick={() => onOpenProject(emo)}
              onPointerMove={handleTileTilt}
              onPointerLeave={resetTileTilt}
            >
              <img src={emo.gallery[0]?.src ?? emo.coverImage} alt={emo.gallery[0]?.alt ?? emo.coverAlt} />
              <span className="mosaic-pill">DEMO EN ITCH.IO</span>
              <span className="mosaic-caption">
                <small>IP ORIGINAL · HTML5 CANVAS</small>
                <strong>EMO-SHIFT TRAVEL</strong>
              </span>
            </button>

            <button
              type="button"
              className="mosaic-tile"
              onClick={() => onOpenProject(chest)}
              onPointerMove={handleTileTilt}
              onPointerLeave={resetTileTilt}
            >
              <img src={chest.coverImage} alt={chest.coverAlt} />
              <span className="mosaic-caption">
                <small>THREE.JS · TYPESCRIPT</small>
                <strong>Striker’s Gambit 3D</strong>
              </span>
            </button>

            <button
              type="button"
              className="mosaic-tile"
              onClick={() => onOpenProject(flex)}
              onPointerMove={handleTileTilt}
              onPointerLeave={resetTileTilt}
            >
              <img src={flex.coverImage} alt={flex.coverAlt} />
              <span className="mosaic-pill mosaic-pill-proto">PROTOTIPO</span>
              <span className="mosaic-caption">
                <small>NODE.JS + C# · EN DESARROLLO</small>
                <strong>Flextech 7.0</strong>
              </span>
            </button>

            <button
              type="button"
              className="mosaic-tile mosaic-wide"
              onClick={() => onOpenProject(jam)}
              onPointerMove={handleTileTilt}
              onPointerLeave={resetTileTilt}
            >
              <img src={jam.coverImage} alt={jam.coverAlt} />
              <span className="mosaic-caption">
                <small>2× 1.ER PUESTO CREATIVIDAD · CALI GAME JAM</small>
                <strong>Bugs A Light &amp; PlayForChange</strong>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
