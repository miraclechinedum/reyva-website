import SectionKicker from '@/components/ui/SectionKicker';
import ArrowLink from '@/components/ui/ArrowLink';
import CapabilityAccordion from '@/components/services/CapabilityAccordion';
import { servicePillars } from '@/data/services';

export default function ServicesOverview() {
  return (
    <section className="capabilities-section" aria-labelledby="capabilities-title">
      <div className="section-shell">
        <div className="section-heading capabilities-heading">
          <div>
            <SectionKicker left="03 / WHAT WE BRING" right="ONE PARTNER. MORE POSSIBILITIES." />
            <h2 id="capabilities-title" data-reveal>
              From first thought
              <br />
              to <em>what&apos;s next.</em>
            </h2>
          </div>
          <div className="capabilities-intro" data-reveal>
            <p>
              Whether you need a sharper identity, a smarter system or something that doesn&apos;t exist yet, we bring
              the right minds together to make it happen.
            </p>
            <ArrowLink href="/services/" direction="right">
              All services
            </ArrowLink>
          </div>
        </div>
        <CapabilityAccordion pillars={servicePillars} />
      </div>
    </section>
  );
}
