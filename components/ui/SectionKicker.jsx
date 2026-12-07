/** Small mono label row with a hairline rule that opens most sections. */
export default function SectionKicker({ left, right, className = '' }) {
  return (
    <div className={`section-kicker ${className}`.trim()}>
      <span>{left}</span>
      {right ? <span>{right}</span> : null}
    </div>
  );
}
