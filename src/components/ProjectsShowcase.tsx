import { useState } from 'react';
import {
  REAL_PROJECTS,
  SECTOR_FILTERS,
  type ProjectSector,
  type RealProjectCase,
} from '../data/projects';

interface ProjectsShowcaseProps {
  onSelectProject: (project: RealProjectCase) => void;
}

export function ProjectsShowcase({ onSelectProject }: ProjectsShowcaseProps) {
  const [activeSector, setActiveSector] = useState<ProjectSector>('all');

  const visibleProjects =
    activeSector === 'all'
      ? REAL_PROJECTS
      : REAL_PROJECTS.filter((project) => project.sector === activeSector);

  const colStart = visibleProjects.filter((_, idx) => idx % 2 === 0);
  const colEnd = visibleProjects.filter((_, idx) => idx % 2 === 1);

  return (
    <section id="projects" className="band-paper" data-nav-tone="light">
      <div className="clau-container">
        <h2 className="chapter-sculpture" data-reveal="heading">
          مشاريع
          <br />
          حقيقية.
        </h2>

        <div className="gallery-filters" role="group" aria-label="تصفية المشاريع حسب القطاع">
          {SECTOR_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className="gallery-filter-link"
              aria-pressed={activeSector === filter.id}
              onClick={() => setActiveSector(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="staggered-gallery">
          {/* Column 1 (Scroll parallax upward drift) */}
          <div className="gallery-col" data-parallax="-26">
            {colStart.map((project, idx) => (
              <article
                key={project.id}
                className="gallery-tile"
                data-align={idx % 2 === 1 ? 'end' : 'start'}
                data-reveal
                style={{ ['--reveal-delay' as string]: idx }}
              >
                <div
                  className="gallery-tile-media"
                  data-cursor="افتح ↗"
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  aria-label={`افتح دراسة حالة ${project.clientName}`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={1408}
                    height={768}
                    loading="lazy"
                  />
                </div>

                <div className="gallery-caption">
                  <span>
                    {project.clientName} — {project.location}
                  </span>
                  <span style={{ opacity: 0.72 }}>
                    {project.sectorLabel} · {project.tools.slice(0, 3).join(' / ')}
                  </span>
                  <div>
                    <button
                      type="button"
                      className="clau-link clau-link-tilt"
                      onClick={() => onSelectProject(project)}
                    >
                      افتح السيستم والمحاكاة ↗
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Column 2 (Opposite scroll parallax drift + narrow intro paragraph) */}
          <div className="gallery-col" data-parallax="26">
            <div className="gallery-intro-block">
              <p className="body-voice">
                أنظمة أوتوميشن وذكاء اصطناعي متصممة على مقاس قطاعات حقيقية في مصر والخليج — من
                العيادات الطبية والمتاجر الإلكترونية لحد العقارات وسلاسل المطاعم. اضغط على أي مشروع
                عشان تشوف الـ Nodes وتجرب المحاكاة الحية.
              </p>
            </div>

            {colEnd.map((project, idx) => (
              <article
                key={project.id}
                className="gallery-tile"
                data-align={idx % 2 === 0 ? 'end' : 'start'}
                data-reveal
                style={{ ['--reveal-delay' as string]: idx + 1 }}
              >
                <div
                  className="gallery-tile-media"
                  data-cursor="افتح ↗"
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  aria-label={`افتح دراسة حالة ${project.clientName}`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={1408}
                    height={768}
                    loading="lazy"
                  />
                </div>

                <div className="gallery-caption">
                  <span>
                    {project.clientName} — {project.location}
                  </span>
                  <span style={{ opacity: 0.72 }}>
                    {project.sectorLabel} · {project.tools.slice(0, 3).join(' / ')}
                  </span>
                  <div>
                    <button
                      type="button"
                      className="clau-link clau-link-tilt"
                      onClick={() => onSelectProject(project)}
                    >
                      افتح السيستم والمحاكاة ↗
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
