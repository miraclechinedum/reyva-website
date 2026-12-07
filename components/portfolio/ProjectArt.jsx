/**
 * Original CSS-built key visuals for each concept study (no external images).
 * Purely decorative markup; the parent provides the accessible description.
 */

function OrbitArt() {
  return (
    <div className="project-art orbit-art">
      <div className="orbit-sun" />
      <div className="orbit-ring ring-a" />
      <div className="orbit-ring ring-b" />
      <div className="orbit-type">
        A NEW
        <br />
        <i>kind</i> of
        <br />
        culture.
      </div>
      <div className="orbit-label">ORBIT® / CULTURE IN MOTION</div>
      <div className="orbit-tag">O—01</div>
    </div>
  );
}

function FormaArt() {
  return (
    <div className="project-art forma-art">
      <div className="forma-browser">
        <div className="browser-bar">
          <i />
          <i />
          <i />
          <span>forma.work</span>
        </div>
        <div className="forma-nav">
          <b>forma</b>
          <span>Objects / Journal / About</span>
        </div>
        <div className="forma-hero-text">
          Less, but
          <br />
          <em>considered.</em>
        </div>
        <div className="forma-objects">
          <div className="forma-object obj-one" />
          <div className="forma-object obj-two" />
          <div className="forma-object obj-three" />
        </div>
        <div className="forma-footer">OBJECTS FOR EVERYDAY RITUALS — 2026</div>
      </div>
    </div>
  );
}

function PulseArt() {
  return (
    <div className="project-art pulse-art">
      <div className="pulse-glow" />
      <div className="pulse-window">
        <div className="pulse-head">
          <span>pulse / overview</span>
          <b>•••</b>
        </div>
        <div className="pulse-title">
          Your work,
          <br />
          <em>in rhythm.</em>
        </div>
        <div className="pulse-stats">
          <div>
            <small>ACTIVE PROJECTS</small>
            <strong>08</strong>
          </div>
          <div>
            <small>THIS WEEK</small>
            <strong>On track</strong>
          </div>
        </div>
        <div className="pulse-bars">
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
      </div>
      <div className="pulse-orbit">P</div>
    </div>
  );
}

function CommonGroundArt() {
  return (
    <div className="project-art common-art">
      <div className="common-sun" />
      <div className="common-copy">
        <span>GOOD THINGS GROW</span>
        <strong>
          COMMON
          <br />
          <i>GROUND</i>
        </strong>
        <small>GROWN WITH INTENTION / EST. 2026</small>
      </div>
      <div className="common-leaf leaf-one" />
      <div className="common-leaf leaf-two" />
      <div className="common-seal">
        C/G
        <br />✳
      </div>
    </div>
  );
}

const artBySlug = {
  orbit: OrbitArt,
  forma: FormaArt,
  pulse: PulseArt,
  'common-ground': CommonGroundArt
};

export default function ProjectArt({ slug }) {
  const Art = artBySlug[slug];
  return Art ? <Art /> : <div className="project-art" />;
}
