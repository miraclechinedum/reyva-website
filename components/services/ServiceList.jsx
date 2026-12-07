'use client';

import { useState } from 'react';
import Disclosure from '@/components/ui/Disclosure';

/** Services page: individual services inside a pillar, each expandable. */
export default function ServiceList({ services }) {
  const [open, setOpen] = useState(() => new Set());

  const toggle = name =>
    setOpen(current => {
      const next = new Set(current);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });

  return (
    <div className="service-list">
      {services.map((service, index) => (
        <Disclosure
          key={service.name}
          className="service-row"
          open={open.has(service.name)}
          onToggle={() => toggle(service.name)}
          button={
            <>
              <span className="service-row-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="service-row-name">{service.name}</span>
            </>
          }
        >
          <p>{service.body}</p>
        </Disclosure>
      ))}
    </div>
  );
}
