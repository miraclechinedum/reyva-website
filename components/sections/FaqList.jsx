'use client';

import { useState } from 'react';
import Disclosure from '@/components/ui/Disclosure';

export default function FaqList({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <Disclosure
          key={item.question}
          className="faq-item"
          open={openIndex === index}
          onToggle={() => setOpenIndex(current => (current === index ? null : index))}
          button={<span className="faq-question">{item.question}</span>}
        >
          <p>{item.answer}</p>
        </Disclosure>
      ))}
    </div>
  );
}
