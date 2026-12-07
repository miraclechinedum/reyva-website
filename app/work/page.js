import Link from 'next/link';
import PageHero from '@/components/layout/PageHero';
import WorkGrid from '@/components/portfolio/WorkGrid';
import ConceptNotice from '@/components/portfolio/ConceptNotice';
import ArrowLink from '@/components/ui/ArrowLink';
import Marquee from '@/components/ui/Marquee';
import { projects } from '@/data/projects';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Our Work',
  description:
    'Concept studies from Reyva across brand identity, web and e-commerce, and product design — exploring Orbit, Forma, Pulse and Common Ground.',
  path: '/work/'
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        kicker="WORK / SELECTED EXPLORATIONS"
        kickerRight={`${String(projects.length).padStart(2, '0')} CONCEPT STUDIES`}
        title={
          <>
            Made to <em>move.</em>
          </>
        }
        lede="Good work should do more than look good. It should make something happen. These studies show how we think across brand, digital and product."
        aside={<ConceptNotice className="hero-notice" />}
      />

      <section className="section-shell work-page-grid" aria-label="Concept studies">
        <WorkGrid projects={projects} headingLevel={2} />
      </section>

      <Marquee
        items={['Brand worlds', 'Digital homes', 'Useful products', 'Systems that connect']}
        className="ticker ticker-violet"
        label="What the studies explore"
      />

      <section className="section-shell work-index" aria-labelledby="index-title">
        <div className="work-index-head">
          <h2 id="index-title" data-reveal>
            The <em>index.</em>
          </h2>
          <p>Every study at a glance: what it is, where it sits and what we explored.</p>
        </div>
        <ol className="work-index-list">
          {projects.map(project => (
            <li key={project.slug} data-reveal>
              <Link href={`/work/${project.slug}/`} className="work-index-row">
                <span className="wi-code">{project.code}</span>
                <span className="wi-title">{project.title}</span>
                <span className="wi-sector">{project.sector}</span>
                <span className="wi-disciplines">{project.disciplines.join(' / ')}</span>
                <span className="wi-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="work-index-cta">
          <p>Have a project in mind? Let&apos;s talk about what it could become.</p>
          <ArrowLink href="/contact/" variant="dark">
            Start a project
          </ArrowLink>
        </div>
      </section>
    </>
  );
}
