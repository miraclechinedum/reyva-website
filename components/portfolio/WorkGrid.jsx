'use client';

import { useEffect, useMemo, useState } from 'react';
import ProjectCard from '@/components/portfolio/ProjectCard';
import { projectCategories } from '@/data/projects';

/**
 * Portfolio grid with optional category filters.
 * The initial filter can be set with ?category=brand|digital|product, and the
 * URL is kept in sync (without a navigation) so filtered views can be shared.
 */
export default function WorkGrid({ projects, showFilters = true, headingLevel = 3 }) {
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!showFilters) return;
    const fromUrl = new URLSearchParams(window.location.search).get('category');
    if (fromUrl && projectCategories.some(category => category.id === fromUrl)) {
      setFilter(fromUrl);
    }
  }, [showFilters]);

  const counts = useMemo(() => {
    const result = { all: projects.length };
    projectCategories.forEach(({ id }) => {
      if (id !== 'all') result[id] = projects.filter(p => p.categories.includes(id)).length;
    });
    return result;
  }, [projects]);

  const visible = filter === 'all' ? projects : projects.filter(p => p.categories.includes(filter));

  const choose = id => {
    setFilter(id);
    const url = new URL(window.location.href);
    if (id === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', id);
    window.history.replaceState(window.history.state, '', url);
  };

  const activeLabel = projectCategories.find(c => c.id === filter)?.label;

  return (
    <div className="work-browser">
      {showFilters ? (
        <div className="work-toolbar">
          <div className="filter-group" role="group" aria-label="Filter concept studies by category">
            {projectCategories.map(category => (
              <button
                key={category.id}
                type="button"
                className={`filter-button ${filter === category.id ? 'active' : ''}`}
                aria-pressed={filter === category.id}
                onClick={() => choose(category.id)}
              >
                {category.label}
                <span>{String(counts[category.id]).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
          <span className="work-note">CONCEPT STUDIES — NOT CLIENT COMMISSIONS</span>
        </div>
      ) : null}

      <p className="visually-hidden" aria-live="polite">
        {showFilters ? `Showing ${visible.length} ${activeLabel === 'All explorations' ? '' : activeLabel} concept ${visible.length === 1 ? 'study' : 'studies'}` : ''}
      </p>

      <div className={`work-grid ${filter !== 'all' ? 'is-filtered' : ''}`} key={filter}>
        {visible.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} headingLevel={headingLevel} />
        ))}
      </div>
    </div>
  );
}
