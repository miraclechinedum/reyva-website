import ArrowLink from '@/components/ui/ArrowLink';

export default function Hero() {
  return (
    <section className="hero section-shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-in" style={{ '--d': 0 }}>
          <span className="eyebrow-dot" /> Independent creative &amp; technology agency
        </p>
        <h1 id="hero-title" className="hero-title">
          <span className="hero-line" style={{ '--d': 1 }}>
            <span>Make your</span>
          </span>
          <span className="hero-line" style={{ '--d': 2 }}>
            <span>
              next move{' '}
              <span className="hero-word">
                matter
                <span className="hero-star" aria-hidden="true">
                  ✳
                </span>
              </span>
            </span>
          </span>
        </h1>
        <div className="hero-bottom hero-in" style={{ '--d': 4 }}>
          <p className="hero-description">
            A full-service creative and technology agency. We help startups, SMEs and established businesses turn
            ambitious ideas into brands, digital experiences and products.
          </p>
          <div className="hero-actions">
            <ArrowLink href="/contact/" variant="dark">
              Have a project?
            </ArrowLink>
            <ArrowLink href="/work/" variant="text" direction="down-right">
              Explore our work
            </ArrowLink>
          </div>
        </div>
      </div>

      <div className="hero-art hero-in" style={{ '--d': 3 }} role="img" aria-label="Abstract Reyva artwork: a glowing form circled by orbit lines on electric violet">
        <div className="art-grid" />
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orb-core" />
        <div className="art-sticker sticker-top">
          IDEAS
          <br />
          IN MOTION <span>↗</span>
        </div>
        <div className="art-sticker sticker-side">
          R / 01
          <br />
          <small>MAKE IT REAL</small>
        </div>
        <div className="art-bottom-note">
          <span>STRATEGY</span>
          <span>DESIGN</span>
          <span>ENGINEERING</span>
        </div>
        <div className="art-cross cross-one">+</div>
        <div className="art-cross cross-two">+</div>
      </div>

      <div className="hero-meta">
        <span>BRAND / DIGITAL / SOFTWARE / SYSTEMS</span>
        <span>
          BUILT FOR WHAT&apos;S NEXT <b aria-hidden="true">↓</b>
        </span>
      </div>
    </section>
  );
}
