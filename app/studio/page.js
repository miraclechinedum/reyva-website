import PageHero from '@/components/layout/PageHero';
import SectionKicker from '@/components/ui/SectionKicker';
import ArrowLink from '@/components/ui/ArrowLink';
import Statement from '@/components/sections/Statement';
import ProcessGrid from '@/components/sections/ProcessGrid';
import Audiences from '@/components/sections/Audiences';
import ContactCta from '@/components/sections/ContactCta';
import { principles } from '@/data/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Studio',
  description:
    'Reyva is an independent creative and technology agency. Strategists, designers and engineers working together to help ambitious businesses make their next move matter.',
  path: '/studio/'
});

export default function StudioPage() {
  return (
    <>
      <PageHero
        kicker="STUDIO / ABOUT REYVA"
        kickerRight="INDEPENDENT BY DESIGN"
        title={
          <>
            One part creative.
            <br />
            One part technology.
            <br />
            <em>All forward.</em>
          </>
        }
        lede="Reyva is a full-service creative and technology agency. We help startups, SMEs and established businesses build brands, digital experiences and technology products."
      />

      <section className="studio-manifesto section-shell" aria-labelledby="manifesto-title">
        <div className="manifesto-art" aria-hidden="true">
          <div className="manifesto-orb" />
          <span className="manifesto-sticker">MAKE IT REAL ↗</span>
          <span className="manifesto-ring" />
        </div>
        <div className="manifesto-copy">
          <SectionKicker left="01 / WHY REYVA" />
          <h2 id="manifesto-title" data-reveal>
            The next big thing doesn&apos;t happen <em>by accident.</em>
          </h2>
          <p className="manifesto-lede" data-reveal>
            It takes clear thinking, brave creativity and technology that works as hard as your ambition. Most
            businesses end up stitching those together from different suppliers. We bring them under one roof.
          </p>
          <p data-reveal>
            That means the people shaping your brand talk to the people building your product. Strategy informs design,
            design respects engineering, and engineering makes the ideas real. Fewer hand-offs, fewer compromises, and
            work that holds together from first impression to everyday use.
          </p>
          <ArrowLink href="/services/" direction="right">
            What we do
          </ArrowLink>
        </div>
      </section>

      <section className="principles section-shell" aria-labelledby="principles-title">
        <SectionKicker left="02 / WHAT WE BELIEVE" right="A FEW THINGS WE HOLD ONTO" />
        <h2 id="principles-title" className="visually-hidden">
          What we believe
        </h2>
        <ol className="principles-list">
          {principles.map((principle, index) => (
            <li key={principle.title} data-reveal style={{ '--i': index }}>
              <span className="principle-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <Statement label="THE REYVA POINT OF VIEW" />

      <section className="approach-section section-shell" aria-labelledby="studio-process-title">
        <div className="section-heading">
          <div>
            <SectionKicker left="03 / HOW WE MOVE" right="THOUGHTFUL BY DESIGN" />
            <h2 id="studio-process-title" data-reveal>
              Good process.
              <br />
              <em>Better outcomes.</em>
            </h2>
          </div>
          <p data-reveal>Clear steps, close collaboration and no mystery about what happens next.</p>
        </div>
        <ProcessGrid detailed />
      </section>

      <Audiences number="04" />
      <ContactCta number="05" />
    </>
  );
}
