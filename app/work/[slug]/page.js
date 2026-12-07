import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ProjectArt from '@/components/portfolio/ProjectArt';
import ProjectGallery from '@/components/portfolio/ProjectGallery';
import ConceptNotice from '@/components/portfolio/ConceptNotice';
import ArrowLink from '@/components/ui/ArrowLink';
import SectionKicker from '@/components/ui/SectionKicker';
import JsonLd from '@/components/layout/JsonLd';
import { getAdjacentProjects, getProject, projects } from '@/data/projects';
import { getPillar } from '@/data/services';
import { absoluteUrl, site } from '@/data/site';
import { pageMetadata } from '@/lib/metadata';

// Every case-study page is generated at build time; unknown slugs 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} — Concept study`,
    description: `${project.summary} ${project.description}`,
    path: `/work/${project.slug}/`,
    type: 'article'
  });
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(project.slug);
  const services = project.relatedServices.map(getPillar).filter(Boolean);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: `${project.title} — concept study`,
    description: project.description,
    url: absoluteUrl(`/work/${project.slug}/`),
    creator: { '@type': 'Organization', name: site.name, url: site.url },
    genre: 'Illustrative concept study',
    keywords: project.disciplines.join(', ')
  };

  return (
    <article className="case-study">
      <header className="case-hero section-shell">
        <Link href="/work/" className="back-link">
          <ArrowLeft aria-hidden="true" strokeWidth={1.6} /> All work
        </Link>
        <SectionKicker left={`CONCEPT STUDY / ${project.code}`} right={project.categories.join(' / ').toUpperCase()} />
        <div className="case-hero-grid">
          <h1 className="page-title case-title">
            {project.title}
            <span className="case-title-dot">.</span>
          </h1>
          <div className="case-hero-aside">
            <p className="page-lede">{project.summary}</p>
            <dl className="case-meta">
              <div>
                <dt>Type</dt>
                <dd>Illustrative concept study</dd>
              </div>
              <div>
                <dt>Sector</dt>
                <dd>{project.sector}</dd>
              </div>
              <div>
                <dt>Disciplines</dt>
                <dd>{project.disciplines.join(', ')}</dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <div className="case-visual section-shell" role="img" aria-label={`Key visual for the ${project.title} concept study`}>
        <ProjectArt slug={project.slug} />
      </div>

      <div className="section-shell">
        <ConceptNotice className="case-notice">
          {`${project.title} is an illustrative concept study, not a client commission. The brief below is hypothetical, and there are no client results or testimonials to report.`}
        </ConceptNotice>
      </div>

      <section className="case-body section-shell" aria-labelledby="brief-title">
        <div className="case-col-label">
          <span>01</span>
          <h2 id="brief-title">The brief</h2>
          <p className="case-col-note">(Hypothetical)</p>
        </div>
        <div className="case-col-content">
          <p className="case-lead" data-reveal>
            {project.brief}
          </p>
          <p>{project.description}</p>
        </div>
      </section>

      <section className="case-body section-shell" aria-labelledby="approach-title">
        <div className="case-col-label">
          <span>02</span>
          <h2 id="approach-title">Our exploration</h2>
        </div>
        <div className="case-col-content">
          {project.approach.map(paragraph => (
            <p key={paragraph.slice(0, 24)} data-reveal>
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="case-gallery section-shell" aria-label={`${project.title} mockups`}>
        <ProjectGallery slug={project.slug} />
      </section>

      <section className="case-system section-shell" aria-labelledby="system-title">
        <div className="case-col-label">
          <span>03</span>
          <h2 id="system-title">The system</h2>
        </div>
        <div className="case-col-content">
          <ul className="palette" aria-label="Colour palette">
            {project.palette.map(colour => (
              <li key={colour.hex} data-reveal>
                <span className="swatch" style={{ background: colour.hex }} />
                <span className="swatch-name">{colour.name}</span>
                <span className="swatch-hex">{colour.hex}</span>
              </li>
            ))}
          </ul>
          <p className="type-note">
            <span>TYPE</span>
            {project.typeNotes}
          </p>
        </div>
      </section>

      <section className="case-body section-shell" aria-labelledby="deliverables-title">
        <div className="case-col-label">
          <span>04</span>
          <h2 id="deliverables-title">What the study covers</h2>
        </div>
        <div className="case-col-content">
          <ol className="deliverables">
            {project.deliverables.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {item}
              </li>
            ))}
          </ol>
          {services.length ? (
            <div className="case-services">
              <p>Related services</p>
              <ul>
                {services.map(pillar => (
                  <li key={pillar.id}>
                    <Link href={`/services/#${pillar.id}`}>
                      {pillar.title} <ArrowRight aria-hidden="true" strokeWidth={1.6} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <nav className="case-pager section-shell" aria-label="More concept studies">
        <Link href={`/work/${previous.slug}/`} className="pager-link pager-prev">
          <span className="pager-label">
            <ArrowLeft aria-hidden="true" strokeWidth={1.6} /> Previous study
          </span>
          <span className="pager-title">{previous.title}</span>
        </Link>
        <Link href={`/work/${next.slug}/`} className="pager-link pager-next">
          <span className="pager-label">
            Next study <ArrowRight aria-hidden="true" strokeWidth={1.6} />
          </span>
          <span className="pager-title">{next.title}</span>
        </Link>
      </nav>

      <section className="case-cta">
        <div className="section-shell case-cta-inner">
          <h2>
            Make something
            <br />
            <em>like this.</em>
          </h2>
          <div>
            <p>Have a brand, website or product that needs this kind of thinking? Tell us about it.</p>
            <ArrowLink href={`/contact/?type=${services[0]?.formValue || 'mixed'}`} variant="lime">
              Start a project
            </ArrowLink>
          </div>
        </div>
      </section>

      <JsonLd data={schema} />
    </article>
  );
}
