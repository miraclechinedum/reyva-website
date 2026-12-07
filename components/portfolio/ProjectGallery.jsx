/**
 * A second, bespoke CSS-built mockup for each concept study, shown on the
 * case-study page. All artwork is original markup — no external images.
 */

function OrbitGallery() {
  return (
    <div className="gallery-grid">
      <figure className="gallery-panel g-orbit-poster">
        <div className="mock-poster">
          <span className="poster-top">ORBIT® PRESENTS</span>
          <div className="poster-rings">
            <i />
            <i />
            <b />
          </div>
          <strong>
            Night
            <br />
            <em>one.</em>
          </strong>
          <span className="poster-foot">
            <span>MUSIC / TALKS / ART</span>
            <span>FRI — 14</span>
          </span>
        </div>
        <figcaption>Poster system — the rings frame every line-up.</figcaption>
      </figure>
      <figure className="gallery-panel g-orbit-phone">
        <div className="mock-phone">
          <div className="phone-notch" />
          <div className="phone-now">
            <span>NOW</span>
            <b />
          </div>
          <ul className="phone-events">
            <li>
              <span>FRI</span>Night one <i>↗</i>
            </li>
            <li>
              <span>SAT</span>Open studio <i>↗</i>
            </li>
            <li>
              <span>SUN</span>Slow talks <i>↗</i>
            </li>
          </ul>
        </div>
        <figcaption>Events orbit a central “now”.</figcaption>
      </figure>
    </div>
  );
}

function FormaGallery() {
  const products = [
    { name: 'Vessel No. 3', note: 'Stoneware', shape: 'one' },
    { name: 'Low Bowl', note: 'Glazed clay', shape: 'two' },
    { name: 'Tall Form', note: 'Ash wood', shape: 'three' }
  ];
  return (
    <div className="gallery-grid">
      <figure className="gallery-panel g-forma-shop">
        <div className="mock-shop">
          <div className="shop-head">
            <b>forma</b>
            <span>Objects (12)</span>
            <span>Bag (0)</span>
          </div>
          <div className="shop-grid">
            {products.map(product => (
              <div className="shop-card" key={product.name}>
                <div className={`shop-thumb thumb-${product.shape}`}>
                  <i />
                </div>
                <span className="shop-name">{product.name}</span>
                <span className="shop-note">{product.note}</span>
              </div>
            ))}
          </div>
        </div>
        <figcaption>Shop templates — products lead, the interface steps back.</figcaption>
      </figure>
      <figure className="gallery-panel g-forma-journal">
        <div className="mock-journal">
          <span>JOURNAL — 04</span>
          <strong>
            On making
            <br />
            <em>slowly.</em>
          </strong>
          <p>Stories sit beside the shop, not behind it.</p>
          <div className="journal-rule" />
        </div>
        <figcaption>Editorial stories alongside products.</figcaption>
      </figure>
    </div>
  );
}

function PulseGallery() {
  const columns = [
    { name: 'Up next', cards: 3 },
    { name: 'In flow', cards: 2 },
    { name: 'Stuck', cards: 1, alert: true }
  ];
  return (
    <div className="gallery-grid">
      <figure className="gallery-panel g-pulse-board">
        <div className="mock-board">
          <aside className="board-side">
            <b>P</b>
            <i />
            <i />
            <i />
          </aside>
          <div className="board-main">
            <div className="board-head">
              <span>This week</span>
              <span className="board-pill">Rhythm view</span>
            </div>
            <div className="board-cols">
              {columns.map(column => (
                <div className={`board-col ${column.alert ? 'is-alert' : ''}`} key={column.name}>
                  <span>{column.name}</span>
                  {Array.from({ length: column.cards }, (_, i) => (
                    <div className="board-card" key={i}>
                      <i />
                      <i />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        <figcaption>One accent colour carries meaning: what&apos;s stuck stands out.</figcaption>
      </figure>
      <figure className="gallery-panel g-pulse-map">
        <div className="mock-map">
          <span className="map-node map-core">PULSE</span>
          <span className="map-node n1">Chat</span>
          <span className="map-node n2">Docs</span>
          <span className="map-node n3">Calendar</span>
          <span className="map-node n4">CRM</span>
          <svg viewBox="0 0 300 300" aria-hidden="true">
            <path d="M150 150 L60 70 M150 150 L245 75 M150 150 L55 230 M150 150 L240 228" />
          </svg>
        </div>
        <figcaption>Integration map — connect, don&apos;t replace.</figcaption>
      </figure>
    </div>
  );
}

function CommonGroundGallery() {
  return (
    <div className="gallery-grid">
      <figure className="gallery-panel g-common-pack">
        <div className="mock-pack">
          <div className="pack-bag">
            <div className="pack-seal">
              C/G
              <br />✳
            </div>
            <strong>
              COMMON
              <br />
              <i>GROUND</i>
            </strong>
            <span>SEASONAL / SHARED / GROWN</span>
          </div>
          <div className="pack-jar">
            <span>JAM</span>
            <b>No. 2</b>
          </div>
        </div>
        <figcaption>Packaging — the seal works as a stamp, sticker and sign.</figcaption>
      </figure>
      <figure className="gallery-panel g-common-voice">
        <div className="mock-voice">
          <span>TONE OF VOICE</span>
          <p>
            “Pull up a chair.
            <br />
            <em>There&apos;s always room.</em>”
          </p>
          <ul>
            <li>Generous, not grand</li>
            <li>Plain, not plain-looking</li>
            <li>Warm, never precious</li>
          </ul>
        </div>
        <figcaption>Verbal identity: friendly and direct.</figcaption>
      </figure>
    </div>
  );
}

const galleries = {
  orbit: OrbitGallery,
  forma: FormaGallery,
  pulse: PulseGallery,
  'common-ground': CommonGroundGallery
};

export default function ProjectGallery({ slug }) {
  const Gallery = galleries[slug];
  return Gallery ? <Gallery /> : null;
}
