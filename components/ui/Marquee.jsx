/**
 * An infinite horizontal marquee. The words are read once by assistive
 * technology; the duplicated track that creates the loop is aria-hidden.
 */
export default function Marquee({ items, className = '', label, separator = '✳', repeat = 2 }) {
  const sequence = Array.from({ length: repeat }, () => items).flat();

  const renderRun = (list, keyPrefix) =>
    list.map((item, index) => (
      <span className="marquee-item" key={`${keyPrefix}-${index}`}>
        <span>{item}</span>
        <b aria-hidden="true">{separator}</b>
      </span>
    ));

  return (
    <div className={`marquee ${className}`.trim()} role="region" aria-label={label}>
      <p className="visually-hidden">{items.join(' · ')}</p>
      <div className="marquee-track" aria-hidden="true">
        <div className="marquee-run">{renderRun(sequence, 'a')}</div>
        <div className="marquee-run">{renderRun(sequence, 'b')}</div>
      </div>
    </div>
  );
}
