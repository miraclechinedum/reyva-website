import { Info } from 'lucide-react';

/** The standing disclaimer that every portfolio entry is a concept study. */
export default function ConceptNotice({ className = '', children }) {
  return (
    <p className={`concept-notice ${className}`.trim()}>
      <Info aria-hidden="true" strokeWidth={1.6} />
      <span>
        {children ||
          'These are illustrative concept studies created to show Reyva’s creative range. They are not client commissions and include no client results.'}
      </span>
    </p>
  );
}
