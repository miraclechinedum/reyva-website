import PageHero from '@/components/layout/PageHero';
import ServiceList from '@/components/services/ServiceList';
import ArrowLink from '@/components/ui/ArrowLink';
import SectionKicker from '@/components/ui/SectionKicker';
import Marquee from '@/components/ui/Marquee';
import ContactCta from '@/components/sections/ContactCta';
import JsonLd from '@/components/layout/JsonLd';
import { servicePillars } from '@/data/services';
import { projects } from '@/data/projects';
import { engagementModels, site } from '@/data/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Services',
  description:
    'Brand & creative, web & digital experiences, software & product development, and systems & digital transformation — four ways Reyva helps businesses move forward.',
  path: '/services/'
});

function PillarGlyph({ id }) {
  return (
    <div className={`pillar-glyph glyph-${id}`} aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}

export default function ServicesPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Reyva services',
    itemListElement: servicePillars.map((pillar, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: pillar.title,
        description: pillar.description,
        provider: { '@type': 'Organization', name: site.name },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: pillar.title,
          itemListElement: pillar.services.map(service => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: service.name, description: service.body }
          }))
        }
      }
    }))
  };

  return (
    <>
      <PageHero
        kicker="SERVICES / WHAT WE BRING"
        kickerRight="ONE PARTNER. MORE POSSIBILITIES."
        title={
          <>
            Four ways to
            <br />
            <em>move forward.</em>
          </>
        }
        lede="Whether you need a sharper identity, a smarter system or something that doesn't exist yet, we bring the right minds together to make it happen."
      >
        <nav className="pillar-nav" aria-label="Service pillars">
          {servicePillars.map(pillar => (
            <a key={pillar.id} href={`#${pillar.id}`} className={`pillar-tile tile-${pillar.accent}`}>
              <span className="pillar-tile-number">{pillar.number}</span>
              <span className="pillar-tile-title">{pillar.title}</span>
              <span className="pillar-tile-summary">{pillar.summary}</span>
              <span className="pillar-tile-arrow" aria-hidden="true">
                ↘
              </span>
            </a>
          ))}
        </nav>
      </PageHero>

      {servicePillars.map(pillar => {
        const related = projects.filter(project => project.relatedServices[0] === pillar.id);
        return (
          <section key={pillar.id} id={pillar.id} className={`pillar pillar-${pillar.id}`} aria-labelledby={`${pillar.id}-title`}>
            <div className="section-shell pillar-grid">
              <div className="pillar-intro">
                <span className="pillar-number" aria-hidden="true">
                  {pillar.number}
                </span>
                <h2 id={`${pillar.id}-title`} data-reveal>
                  {pillar.title}
                </h2>
                <p className="pillar-summary">{pillar.summary}</p>
                <p className="pillar-description">{pillar.description}</p>
                <div className="pillar-actions">
                  <ArrowLink href={`/contact/?type=${pillar.formValue}`}>{pillar.cta}</ArrowLink>
                  {related.map(project => (
                    <ArrowLink key={project.slug} href={`/work/${project.slug}/`} direction="right" className="pillar-related">
                      See the {project.title} study
                    </ArrowLink>
                  ))}
                </div>
                <PillarGlyph id={pillar.id} />
              </div>
              <ServiceList services={pillar.services} />
            </div>
          </section>
        );
      })}

      <Marquee items={['Brand & creative', 'Web & digital', 'Software & product', 'Systems & transformation']} className="ticker" label="Service pillars" />

      <section className="engage section-shell" aria-labelledby="engage-title">
        <SectionKicker left="HOW WE WORK TOGETHER" right="SHAPED AROUND YOU" />
        <div className="engage-head">
          <h2 id="engage-title" data-reveal>
            Ways to
            <br />
            <em>work together.</em>
          </h2>
          <p>Every engagement starts with a conversation about what you want to achieve. Then we shape the right way to get there.</p>
        </div>
        <div className="engage-grid">
          {engagementModels.map((model, index) => (
            <div className="engage-card" key={model.title} data-reveal style={{ '--i': index }}>
              <span>{model.tag}</span>
              <h3>{model.title}</h3>
              <p>{model.body}</p>
            </div>
          ))}
        </div>
      </section>

      <ContactCta number="—" />
      <JsonLd data={schema} />
    </>
  );
}
