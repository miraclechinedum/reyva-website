'use client';

import { useId } from 'react';
import { Plus } from 'lucide-react';

/**
 * Accessible disclosure row used by the service accordions and the FAQ.
 * The panel stays in the DOM (good for SEO) and animates with grid rows.
 * Controlled: pass `open` and `onToggle`.
 */
export default function Disclosure({ open, onToggle, headingLevel = 3, className = '', button, children }) {
  const id = useId();
  const Heading = `h${headingLevel}`;
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;

  return (
    <div className={`disclosure ${open ? 'is-open' : ''} ${className}`.trim()}>
      <Heading className="disclosure-heading">
        <button
          type="button"
          id={buttonId}
          className="disclosure-button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          {button}
          <span className="disclosure-icon" aria-hidden="true">
            <Plus strokeWidth={1.5} />
          </span>
        </button>
      </Heading>
      <div id={panelId} role="region" aria-labelledby={buttonId} className="disclosure-panel" inert={!open}>
        <div className="disclosure-inner">{children}</div>
      </div>
    </div>
  );
}
