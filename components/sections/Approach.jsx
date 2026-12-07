import SectionKicker from '@/components/ui/SectionKicker';
import ProcessGrid from '@/components/sections/ProcessGrid';

export default function Approach() {
  return (
    <section className="approach-section section-shell" aria-labelledby="approach-title">
      <div className="section-heading">
        <div>
          <SectionKicker left="04 / HOW WE MOVE" right="THOUGHTFUL BY DESIGN" />
          <h2 id="approach-title" data-reveal>
            Good process.
            <br />
            <em>Better outcomes.</em>
          </h2>
        </div>
        <p data-reveal>
          Clear steps, close collaboration and no mystery about what happens next. Here&apos;s how we turn momentum into
          meaningful work.
        </p>
      </div>
      <ProcessGrid />
    </section>
  );
}
