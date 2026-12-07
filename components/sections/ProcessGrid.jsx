import { processSteps } from '@/data/site';

function Symbol({ type }) {
  if (type === 'move') return <div className="process-symbol symbol-move">↗</div>;
  const count = { listen: 3, think: 4, make: 2 }[type] || 0;
  return (
    <div className={`process-symbol symbol-${type}`}>
      {Array.from({ length: count }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}

/** The four-step working process. `detailed` adds the bullet points. */
export default function ProcessGrid({ detailed = false, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return (
    <ol className={`process-grid ${detailed ? 'is-detailed' : ''}`}>
      {processSteps.map((step, index) => (
        <li className="process-card" key={step.index} data-reveal style={{ '--i': index }}>
          <span className="process-index">
            {step.index} — {step.verb.toUpperCase()}
          </span>
          <div aria-hidden="true">
            <Symbol type={step.symbol} />
          </div>
          <Heading>{step.title}</Heading>
          <p>{step.body}</p>
          {detailed ? (
            <ul className="process-detail">
              {step.detail.map(line => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
