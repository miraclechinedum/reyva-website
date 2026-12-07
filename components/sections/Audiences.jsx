import SectionKicker from '@/components/ui/SectionKicker';
import { audiences } from '@/data/site';

export default function Audiences({ number = '05' }) {
  return (
    <section className="fit-section section-shell" aria-labelledby="fit-title">
      <SectionKicker left={`${number} / WHO WE WORK WITH`} right="GOOD PEOPLE. AMBITIOUS PLANS." />
      <h2 id="fit-title" data-reveal>
        Wherever you are
        <br />
        in the <em>journey.</em>
      </h2>
      <div className="fit-grid">
        {audiences.map((audience, index) => (
          <div key={audience.index} data-reveal style={{ '--i': index }}>
            <span className="fit-index">
              {audience.index} <em>/ {audience.who}</em>
            </span>
            <h3>{audience.title}</h3>
            <p>{audience.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
