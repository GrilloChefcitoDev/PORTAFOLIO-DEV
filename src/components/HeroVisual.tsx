import { ArrowDown, ArrowUpRight, Download, ExternalLink, MessageCircle } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { FEATURED_PROJECTS } from '../data/projects';
import type { PortfolioProject } from '../types/studio';

interface HeroVisualProps {
  onOpenProject: (project: PortfolioProject) => void;
}

export function HeroVisual({ onOpenProject }: HeroVisualProps) {
  const leadProject = FEATURED_PROJECTS[0];

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-grid">
          <div>
            <p className="hero-kicker">{PROFILE.eyebrow}</p>

            <h1 id="hero-heading" className="hero-h1">
              {PROFILE.fullName}
              <span className="hero-sub">Portafolio Profesional</span>
            </h1>

            <p className="hero-role">{PROFILE.roleConcrete}</p>
            <p className="hero-why">{PROFILE.whyStatement}</p>

            <div className="hero-actions">
              <a href="#proyectos" className="btn btn-primary">
                Ver proyectos
                <ArrowDown size={16} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp
              </a>
              <a href="#contacto" className="btn btn-secondary">
                <Download size={16} aria-hidden="true" />
                Descargar CV
              </a>
            </div>

            <nav className="hero-links" aria-label="Perfiles y plataformas verificadas">
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="accent-link">
                GitHub <ExternalLink size={14} aria-hidden="true" />
              </a>
              <a href={PROFILE.itchio} target="_blank" rel="noopener noreferrer" className="accent-link">
                itch.io <ExternalLink size={14} aria-hidden="true" />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="accent-link">
                LinkedIn <ExternalLink size={14} aria-hidden="true" />
              </a>
              <a href={PROFILE.vercel} target="_blank" rel="noopener noreferrer" className="accent-link">
                Vercel <ExternalLink size={14} aria-hidden="true" />
              </a>
            </nav>
          </div>

          <div className="hero-preview-card">
            <img
              src={leadProject.coverImage}
              alt={leadProject.coverAlt}
              fetchPriority="high"
            />
            <div className="hero-preview-meta">
              <div>
                <small>PROYECTO PRINCIPAL · IP ORIGINAL</small>
                <strong>{leadProject.title}</strong>
              </div>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => onOpenProject(leadProject)}
              >
                Ver proyecto
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
