'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ProjectArt from '@/components/portfolio/ProjectArt';

/**
 * Interactive portfolio card. On fine pointers a "View study" badge follows
 * the cursor (CSS variables only, no re-renders).
 */
export default function ProjectCard({ project, index = 0, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;

  const onPointerMove = event => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`);
  };

  return (
    <article
      className={`project-card ${project.layout === 'wide' ? 'project-wide' : ''}`}
      style={{ '--i': index }}
    >
      <Link
        href={`/work/${project.slug}/`}
        className="project-hit"
        onPointerMove={onPointerMove}
        aria-label={`${project.title} — concept study: ${project.summary}`}
      >
        <div className="project-visual" role="img" aria-label={`Key visual for the ${project.title} concept study`}>
          <ProjectArt slug={project.slug} />
          <span className="project-cursor" aria-hidden="true">
            View study <ArrowUpRight strokeWidth={1.6} />
          </span>
          <span className="project-concept-tag" aria-hidden="true">
            CONCEPT STUDY
          </span>
        </div>
        <div className="project-info">
          <div>
            <Heading className="project-title">{project.title}</Heading>
            <p>{project.summary}</p>
          </div>
          <div className="project-meta">
            {project.disciplines.slice(0, 2).map(discipline => (
              <span key={discipline}>{discipline}</span>
            ))}
            <b aria-hidden="true">
              <ArrowUpRight strokeWidth={1.4} />
            </b>
          </div>
        </div>
      </Link>
    </article>
  );
}
