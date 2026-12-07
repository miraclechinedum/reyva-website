'use client';

import { useState } from 'react';
import Disclosure from '@/components/ui/Disclosure';
import ArrowLink from '@/components/ui/ArrowLink';

/** Homepage services overview: one pillar expanded at a time. */
export default function CapabilityAccordion({ pillars, defaultOpen = null }) {
  const [openId, setOpenId] = useState(defaultOpen);

  return (
    <div className="capability-list">
      {pillars.map(pillar => (
        <Disclosure
          key={pillar.id}
          className="capability-item"
          open={openId === pillar.id}
          onToggle={() => setOpenId(current => (current === pillar.id ? null : pillar.id))}
          button={
            <>
              <span className="cap-number">{pillar.number}</span>
              <span className="cap-title">{pillar.shortTitle}</span>
              <span className="cap-summary">{pillar.summary}</span>
            </>
          }
        >
          <div className="capability-detail">
            <p>{pillar.description}</p>
            <ul className="service-tags" aria-label={`${pillar.title} services`}>
              {pillar.services.map(service => (
                <li key={service.name}>{service.name}</li>
              ))}
            </ul>
            <div className="capability-links">
              <ArrowLink href={`/services/#${pillar.id}`} direction="right">
                Explore {pillar.shortTitle.toLowerCase()}
              </ArrowLink>
              <ArrowLink href={`/contact/?type=${pillar.formValue}`}>{pillar.cta}</ArrowLink>
            </div>
          </div>
        </Disclosure>
      ))}
    </div>
  );
}
