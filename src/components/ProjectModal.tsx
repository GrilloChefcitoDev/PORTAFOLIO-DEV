import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Box, ChevronLeft, ChevronRight, Code2, ExternalLink, Gamepad2, Globe, X } from 'lucide-react';
import type { PortfolioProject } from '../types/studio';
import { statusClassName } from '../utils/statusStyle';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onNext: () => void;
  onOpen3D: (modelId: string) => void;
}

export function ProjectModal({ project, onClose, onNext, onOpen3D }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    setSlideIdx(0);
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && project.gallery.length > 1) {
        setSlideIdx((i) => (i + 1) % project.gallery.length);
      }
      if (e.key === 'ArrowLeft' && project.gallery.length > 1) {
        setSlideIdx((i) => (i - 1 + project.gallery.length) % project.gallery.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeSlide = project.gallery[slideIdx] || project.gallery[0];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-sheet">
        <div className="modal-head">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="project-cat">
                {project.categoryLabel} · {project.year}
              </span>
              <span className={statusClassName(project.status)}>{project.status}</span>
            </div>
            <h3 id="project-modal-title" style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', margin: '0.2rem 0 0' }}>
              {project.title}
            </h3>
          </div>

          <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar">
            <X size={18} aria-hidden="true" />
            <span>Cerrar</span>
          </button>
        </div>

        <div className="modal-body">
          {/* Resumen breve + enlaces directos inmediatamente visibles (cero fatiga en móvil) */}
          <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--ink)' }}>
            {project.shortDesc} <strong>Mi aporte:</strong> {project.role}. <span style={{ color: 'var(--ink-secondary)' }}>{project.details.result}</span>
          </p>

          <p style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
            {project.stack} · {project.platform}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
            {project.playUrl && (
              <a href={project.playUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <Gamepad2 size={16} aria-hidden="true" />
                {project.playLabel ?? 'Jugar en itch.io'}
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={project.playUrl ? 'btn btn-secondary' : 'btn btn-primary'}
              >
                <Globe size={16} aria-hidden="true" />
                {project.liveLabel ?? 'Ver demo en vivo'}
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <Code2 size={16} aria-hidden="true" />
                Código en GitHub
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {project.model3dId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  const id = project.model3dId!;
                  onClose();
                  onOpen3D(id);
                }}
              >
                <Box size={16} aria-hidden="true" />
                Abrir modelo 3D
              </button>
            )}
          </div>

          {/* Galería visual limpia */}
          {activeSlide && (
            <figure style={{ margin: 0 }}>
              <div
                style={{
                  position: 'relative',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                  background: '#0d1016',
                }}
              >
                <img
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  style={{ width: '100%', maxHeight: '380px', objectFit: 'contain', marginInline: 'auto' }}
                />

                {project.gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ position: 'absolute', left: '0.6rem', top: '50%', transform: 'translateY(-50%)' }}
                      aria-label="Imagen anterior"
                      onClick={() => setSlideIdx((i) => (i - 1 + project.gallery.length) % project.gallery.length)}
                    >
                      <ChevronLeft size={18} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ position: 'absolute', right: '0.6rem', top: '50%', transform: 'translateY(-50%)' }}
                      aria-label="Imagen siguiente"
                      onClick={() => setSlideIdx((i) => (i + 1) % project.gallery.length)}
                    >
                      <ChevronRight size={18} aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <figcaption style={{ marginTop: '0.45rem', display: 'flex', justifyContent: 'space-between', gap: '0.75rem', fontSize: '0.82rem', color: 'var(--ink-muted)', flexWrap: 'wrap' }}>
                <span>{activeSlide.caption}</span>
                {project.gallery.length > 1 && (
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
                    {slideIdx + 1} / {project.gallery.length}
                  </span>
                )}
              </figcaption>
            </figure>
          )}

          {/* Detalles técnicos opcionales (plegados por defecto para evitar fatiga visual) */}
          <details className="modal-tech-details">
            <summary>Ver detalles técnicos y alcance del proyecto</summary>
            <div className="detail-grid">
              <div className="detail-box">
                <h4>Reto</h4>
                <p>{project.details.challenge}</p>
              </div>
              <div className="detail-box">
                <h4>Solución</h4>
                <p>{project.details.solution}</p>
              </div>
              <div className="detail-box">
                <h4>Evidencia</h4>
                <p>{project.verifiedMetric}</p>
              </div>
              <div className="detail-box">
                <h4>Alcance actual</h4>
                <p>{project.details.limitations}</p>
              </div>
            </div>
          </details>

          {project.details.ipNotice && (
            <p style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: 'var(--ink-muted)' }}>
              Nota IP: {project.details.ipNotice}
            </p>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '0.5rem', borderTop: '1px solid var(--border)' }}>
            <button type="button" className="btn btn-secondary" onClick={onNext}>
              Siguiente proyecto
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
