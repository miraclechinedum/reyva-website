import PageHero from '@/components/layout/PageHero';
import ProjectEnquiryForm from '@/components/forms/ProjectEnquiryForm';
import FaqList from '@/components/sections/FaqList';
import { faqs } from '@/data/faqs';
import { site } from '@/data/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Start a Project',
  description:
    'Tell Reyva about your brand, website, product or systems project. Big brief, early idea or something in between — start with a project enquiry.',
  path: '/contact/'
});

const nextSteps = [
  { title: 'We read it properly', body: 'Every enquiry is read by a person, not a filter.' },
  { title: 'A first conversation', body: 'We get in touch to talk through what you are trying to achieve.' },
  { title: 'A clear next step', body: 'If we are a good fit, we suggest how to start — no pressure if not.' }
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        className="contact-hero"
        kicker="CONTACT / YOUR MOVE"
        kickerRight="LET'S MAKE SOMETHING MATTER."
        title={
          <>
            Got a good one?
            <br />
            <em>Let&apos;s go.</em>
          </>
        }
        lede="Tell us what you're thinking. Big brief, early idea or something in between — we're listening."
      />

      <section className="contact-section" aria-label="Project enquiry">
        <div className="contact-shell">
          <aside className="contact-aside">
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
            <h2 className="aside-title">What happens next</h2>
            <ol className="next-steps">
              {nextSteps.map((step, index) => (
                <li key={step.title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            {site.contactEmail ? (
              <p className="contact-email">
                Prefer email? <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
              </p>
            ) : null}
          </aside>
          <ProjectEnquiryForm />
        </div>
      </section>

      <section className="contact-faq section-shell" aria-labelledby="contact-faq-title">
        <h2 id="contact-faq-title">
          Good questions <em>to ask first.</em>
        </h2>
        <FaqList items={faqs.slice(1, 6)} />
      </section>
    </>
  );
}
