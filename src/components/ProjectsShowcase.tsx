import { useState } from 'react';
import { ArrowUpRight, Box, Code2, Gamepad2, Globe } from 'lucide-react';
import { FEATURED_PROJECTS, PROJECT_FILTERS } from '../data/projects';
import type { PortfolioProject, ProjectCategory } from '../types/studio';
import { statusClassName } from '../utils/statusStyle';

interface ProjectsShowcaseProps {
  onOpenProject: (project: PortfolioProject) => void;
  onOpen3D: (modelId: string) => void;
}

const STORY_GAME_SLUGS = new Set(['emo-shift-travel', 'chestgoal-gambit', 'cali-game-jam']);

function ProjectCard({
  project,
  onOpenProject,
  onOpen3D,
}: {
  project: PortfolioProject;
  onOpenProject: (project: PortfolioProject) => void;
  onOpen3D: (modelId: string) => void;
}) {
  const useContain =
    project.slug === 'flextech-prototype' ||
    project.slug === 'ben10-minecraft-mod' ||
    project.slug === 'dexorium';

  return (
    <article className="project-card">
      <button
        type="button"
        className={`project-cover-btn ${useContain ? 'fit-contain' : ''}`}
        onClick={() => onOpenProject(project)}
        aria-label={`Ver detalles de ${project.title}`}
      >
        <img src={project.coverImage} alt={project.coverAlt} loading="lazy" decoding="async" />
      </button>

      <div className="project-body">
        <div className="project-meta-row">
          <span className="project-cat">
            {project.categoryLabel} · {project.year}
          </span>
          <span className={statusClassName(project.status)}>{project.status}</span>
        </div>

        <h3 className="project-name">{project.title}</h3>
        <p className="project-desc">{project.shortDesc}</p>
        <p className="project-role">
          <strong>Mi aporte:</strong> {project.role}
        </p>

        <div className="project-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => onOpenProject(project)}
          >
            Ver resumen
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>

          {project.playUrl && (
            <a
              href={project.playUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="accent-link"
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
              className="accent-link"
            >
              <Globe size={14} aria-hidden="true" />
              {project.playUrl ? 'Presskit' : 'Demo'}
            </a>
          )}

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="accent-link"
            >
              <Code2 size={14} aria-hidden="true" />
              GitHub
            </a>
          )}

          {project.model3dId && (
            <button
              type="button"
              className="accent-link"
              style={{ background: 'none', border: 0 }}
              onClick={() => onOpen3D(project.model3dId!)}
            >
              <Box size={14} aria-hidden="true" />
              3D
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsShowcase({ onOpenProject, onOpen3D }: ProjectsShowcaseProps) {
  const [filter, setFilter] = useState<ProjectCategory>('todos');

  const filtered =
    filter === 'todos'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.categories.includes(filter));

  const groupGames = FEATURED_PROJECTS.filter((p) => STORY_GAME_SLUGS.has(p.slug));
  const groupTech = FEATURED_PROJECTS.filter((p) => !STORY_GAME_SLUGS.has(p.slug));

  return (
    <section className="section section-alt" id="proyectos" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="kicker">PROYECTOS SELECCIONADOS</p>
            <h2 id="projects-heading" className="section-title">
              Trabajo real y verificable
            </h2>
            <p className="section-lead">
              Videojuegos propios, aplicaciones web interactivas y prototipos técnicos con acceso directo a demos y código.
            </p>
          </div>

          <div className="pills" role="group" aria-label="Filtrar proyectos">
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

        {filter === 'todos' ? (
          <>
            <h3 className="group-heading">Videojuegos, Narrativa y Mundos Originales</h3>
            <div className="projects-grid-3">
              {groupGames.map((p) => (
                <ProjectCard key={p.slug} project={p} onOpenProject={onOpenProject} onOpen3D={onOpen3D} />
              ))}
            </div>

            <h3 className="group-heading">Software Interactivo y Experimentos Técnicos</h3>
            <div className="projects-grid-2">
              {groupTech.map((p) => (
                <ProjectCard key={p.slug} project={p} onOpenProject={onOpenProject} onOpen3D={onOpen3D} />
              ))}
            </div>
          </>
        ) : (
          <div className={filtered.length === 3 ? 'projects-grid-3' : 'projects-grid-2'}>
            {filtered.map((p) => (
              <ProjectCard key={p.slug} project={p} onOpenProject={onOpenProject} onOpen3D={onOpen3D} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
