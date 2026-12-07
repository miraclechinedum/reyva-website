/** The four-petal Reyva mark, built from CSS shapes. Decorative only. */
export default function BrandMark({ className = '' }) {
  return (
    <span className={`brand-mark ${className}`.trim()} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}
