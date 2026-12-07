import SectionKicker from '@/components/ui/SectionKicker';
import ArrowLink from '@/components/ui/ArrowLink';

export default function Intro() {
  return (
    <section className="intro section-shell" aria-labelledby="intro-title">
      <SectionKicker left="01 / THE BIG PICTURE" right="GOOD IDEAS, MADE USEFUL." />
      <div className="intro-layout">
        <h2 id="intro-title" data-reveal>
          Big thinking.
          <br />
          <em>Thoughtful making.</em>
          <br />
          Real-world impact.
        </h2>
        <div className="intro-aside" data-reveal>
          <p className="intro-lede">
            The next big thing doesn&apos;t happen by accident. It takes clear thinking, brave creativity and technology
            that works as hard as your ambition.
          </p>
          <p>
            Reyva brings those disciplines together under one roof. We help startups find their shape, growing
            businesses find their edge, and established teams build what comes next.
          </p>
          <ArrowLink href="/studio/" direction="down-right">
            A little about the studio
          </ArrowLink>
        </div>
      </div>
      <div className="intro-stamp" aria-hidden="true">
        <svg viewBox="0 0 140 140" className="stamp-ring">
          <defs>
            <path id="stamp-circle" d="M70,70 m-56,0 a56,56 0 1,1 112,0 a56,56 0 1,1 -112,0" />
          </defs>
          <text>
            <textPath href="#stamp-circle">THINK BEYOND THE BRIEF ✳ THINK BEYOND THE BRIEF ✳ </textPath>
          </text>
        </svg>
        <span className="stamp-core">✳</span>
      </div>
    </section>
  );
}
