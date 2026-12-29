import { useState } from 'react';
import { ArrowUpRight, Box, Code2, Gamepad2, Globe } from 'lucide-react';
import { FEATURED_PROJECTS, PROJECT_FILTERS } from '../data/projects';
import type { PortfolioProject, ProjectCategory } from '../types/studio';
import { statusClassName } from '../utils/statusStyle';

interface ProjectsShowcaseProps {
  onOpenProject: (project: PortfolioProject) => void;
  onOpen3D: (modelId: string) => void;
}

export function ProjectsShowcase({ onOpenProject, onOpen3D }: ProjectsShowcaseProps) {
  const [filter, setFilter] = useState<ProjectCategory>('todos');

  const items =
    filter === 'todos'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.categories.includes(filter));

  return (
    <section className="section section-subtle" id="proyectos" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="kicker">01 / PROYECTOS DESTACADOS</p>
            <h2 id="projects-heading" className="section-title">
              Trabajo seleccionado
            </h2>
          </div>

          <div className="pills" role="group" aria-label="Filtrar proyectos" style={{ marginBottom: 0 }}>
            {PROJECT_FILTERS.map((f) => (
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

        <div className="projects-grid">
          {items.map((project, idx) => (
            <article
              key={project.slug}
              className="project-card spotlight-card card-enter"
              style={{ ['--stagger' as string]: `${Math.min(idx * 50, 220)}ms` }}
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
              }}
            >
              <button
                type="button"
                className="project-cover-btn"
                onClick={() => onOpenProject(project)}
                aria-label={`Explorar proyecto ${project.title}`}
              >
                <img src={project.coverImage} alt={project.coverAlt} loading="lazy" decoding="async" />
              </button>

              <div className="project-body">
                <div className="project-top-meta">
                  <span className="project-cat">
                    {project.categoryLabel} · {project.year}
                  </span>
                  <span className={statusClassName(project.status)}>{project.status}</span>
                </div>

                <h3 className="project-name">{project.title}</h3>
                <p className="project-desc">{project.shortDesc}</p>

                <div className="project-footer">
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ minHeight: '40px', padding: '0.45rem 0.95rem', fontSize: '0.86rem' }}
                    onClick={() => onOpenProject(project)}
                  >
                    Explorar proyecto
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>

                  <div className="project-quick-links">
                    {project.playUrl && (
                      <a
                        href={project.playUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost"
                        style={{ minHeight: '38px' }}
                        aria-label={`${project.playLabel ?? 'Jugar en itch.io'} de ${project.title}`}
                      >
                        <Gamepad2 size={14} aria-hidden="true" />
                        itch.io
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost"
                        style={{ minHeight: '38px' }}
                        aria-label={`${project.liveLabel ?? 'Demo en vivo'} de ${project.title}`}
                      >
                        <Globe size={14} aria-hidden="true" />
                        {project.playUrl ? 'Presskit' : 'En vivo'}
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost"
                        style={{ minHeight: '38px' }}
                        aria-label={`Repositorio GitHub de ${project.title}`}
                      >
                        <Code2 size={14} aria-hidden="true" />
                        GitHub
                      </a>
                    )}
                    {project.model3dId && (
                      <button
                        type="button"
                        className="btn btn-ghost"
                        style={{ minHeight: '38px' }}
                        onClick={() => onOpen3D(project.model3dId!)}
                      >
                        <Box size={14} aria-hidden="true" />
                        3D
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
