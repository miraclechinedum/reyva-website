import SectionKicker from '@/components/ui/SectionKicker';

/**
 * Oversized editorial page header used by the inner pages.
 * `title` may contain JSX (e.g. <em>) for the serif accent.
 */
export default function PageHero({ kicker, kickerRight, title, lede, aside, children, className = '' }) {
  return (
    <section className={`page-hero section-shell ${className}`.trim()}>
      <SectionKicker left={kicker} right={kickerRight} />
      <div className="page-hero-grid">
        <h1 className="page-title" data-reveal>
          {title}
        </h1>
        {lede || aside ? (
          <div className="page-hero-aside" data-reveal>
            {lede ? <p className="page-lede">{lede}</p> : null}
            {aside}
          </div>
        ) : null}
      </div>
      {children}
    </section>
  );
}
