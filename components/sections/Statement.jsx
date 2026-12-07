export default function Statement({ label = 'THE REYVA POINT OF VIEW' }) {
  return (
    <section className="statement-band" aria-labelledby="statement-title">
      <div className="statement-inner">
        <span className="statement-label">{label}</span>
        <h2 id="statement-title" data-reveal>
          Not just a pretty picture.
          <br />
          <em>Not just lines of code.</em>
          <br />
          The right thing, made right.
        </h2>
        <div className="statement-foot">
          <span>CREATIVE THINKING × TECHNOLOGY</span>
          <span>THAT&apos;S THE WORK. ↗</span>
        </div>
      </div>
      <div className="statement-shape" aria-hidden="true">
        <div />
        <i>✳</i>
      </div>
    </section>
  );
}
