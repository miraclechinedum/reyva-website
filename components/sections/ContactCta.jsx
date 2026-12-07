import Link from 'next/link';
import SectionKicker from '@/components/ui/SectionKicker';
import ArrowLink from '@/components/ui/ArrowLink';
import { servicePillars } from '@/data/services';

export default function ContactCta({ number = '07' }) {
  return (
    <section className="contact-cta" aria-labelledby="cta-title">
      <div className="contact-cta-shell">
        <div className="contact-copy">
          <SectionKicker left={`${number} / YOUR MOVE`} right="LET'S MAKE SOMETHING MATTER." />
          <h2 id="cta-title" data-reveal>
            Got a good
            <br />
            one? <em>Let&apos;s go.</em>
          </h2>
          <p>Tell us what you&apos;re thinking. Big brief, early idea or something in between — we&apos;re listening.</p>
          <div className="contact-side-note">
            <span className="contact-star" aria-hidden="true">
              ✳
            </span>
            <span>
              NO PRESSURE.
              <br />
              JUST A GOOD
              <br />
              FIRST CONVERSATION.
            </span>
          </div>
        </div>
        <div className="cta-panel" data-reveal>
          <p className="cta-panel-title">Where would you like to start?</p>
          <ul className="cta-chips">
            {servicePillars.map(pillar => (
              <li key={pillar.id}>
                <Link href={`/contact/?type=${pillar.formValue}`} className={`cta-chip chip-${pillar.accent}`}>
                  <span>{pillar.number}</span>
                  {pillar.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact/?type=mixed" className="cta-chip chip-outline">
                <span>05</span>A mix of things / not sure yet
              </Link>
            </li>
          </ul>
          <ArrowLink href="/contact/" variant="lime">
            Start a project
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
