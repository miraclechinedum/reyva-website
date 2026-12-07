import SectionKicker from '@/components/ui/SectionKicker';
import FaqList from '@/components/sections/FaqList';
import JsonLd from '@/components/layout/JsonLd';
import { faqs } from '@/data/faqs';

export default function FaqSection({ number = '06', items = faqs }) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer }
    }))
  };

  return (
    <section className="faq-section section-shell" aria-labelledby="faq-title">
      <div className="faq-intro">
        <SectionKicker left={`${number} / A FEW GOOD QUESTIONS`} />
        <h2 id="faq-title" data-reveal>
          Before we
          <br />
          <em>get into it.</em>
        </h2>
        <p>Not sure where to begin? That&apos;s a perfectly good place to start.</p>
      </div>
      <FaqList items={items} />
      <JsonLd data={faqSchema} />
    </section>
  );
}
