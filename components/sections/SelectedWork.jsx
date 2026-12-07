import SectionKicker from '@/components/ui/SectionKicker';
import ArrowLink from '@/components/ui/ArrowLink';
import WorkGrid from '@/components/portfolio/WorkGrid';
import ConceptNotice from '@/components/portfolio/ConceptNotice';
import { projects } from '@/data/projects';

export default function SelectedWork() {
  return (
    <section className="work-section section-shell" aria-labelledby="work-title">
      <div className="section-heading">
        <div>
          <SectionKicker left="02 / SELECTED EXPLORATIONS" right="THE WORK SPEAKS" />
          <h2 id="work-title" data-reveal>
            Made to <em>move.</em>
          </h2>
        </div>
        <p data-reveal>Good work should do more than look good. It should make something happen.</p>
      </div>
      <WorkGrid projects={projects} />
      <div className="work-footer">
        <ConceptNotice />
        <ArrowLink href="/work/" variant="outline">
          All concept studies
        </ArrowLink>
      </div>
    </section>
  );
}
