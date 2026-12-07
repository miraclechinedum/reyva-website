/**
 * Portfolio entries.
 *
 * IMPORTANT: every project below is an ILLUSTRATIVE CONCEPT STUDY created to
 * show Reyva's creative range. None is a client commission. They contain no
 * client names, testimonials or results, and must not be presented as such.
 * Replace with approved client work (and verified outcomes) before claiming it.
 */

export const projectCategories = [
  { id: 'all', label: 'All explorations' },
  { id: 'brand', label: 'Brand' },
  { id: 'digital', label: 'Digital' },
  { id: 'product', label: 'Product' }
];

export const projects = [
  {
    slug: 'orbit',
    code: 'O—01',
    title: 'Orbit',
    summary: 'Building a world for a new culture label.',
    categories: ['brand', 'digital'],
    disciplines: ['Brand identity', 'Art direction', 'Digital experience'],
    layout: 'wide',
    sector: 'Culture & events (fictional)',
    description:
      'An expressive identity and digital direction for a fictional culture label. This study explores how a distinctive visual world can move consistently from brand to screen.',
    brief:
      'Imagine a new label that programmes music nights, talks and small exhibitions. It needs an identity loud enough for a poster wall and flexible enough to live on a phone screen, a ticket and a tote bag.',
    approach: [
      'We started with the idea of gravity — people pulled together around a shared moment. That became a system of orbiting rings and a warm, glowing core that can shift colour for every season of events.',
      'The wordmark is set tight and confident, with an italic serif counterpoint for the moments that need a human voice. Rings become a graphic device that frames line-ups, crops photography and animates on screen.',
      'On the web, the same orbit motion becomes navigation: events circle a central "now" so the next thing to do is always at the centre of the experience.'
    ],
    deliverables: [
      'Brand positioning concept',
      'Wordmark and graphic system',
      'Colour and motion principles',
      'Poster and social templates',
      'Event listing web experience'
    ],
    palette: [
      { name: 'Dusk peach', hex: '#F6A58C' },
      { name: 'Ultraviolet', hex: '#5B45F5' },
      { name: 'Signal pink', hex: '#E75CB0' },
      { name: 'Deep plum', hex: '#3B245D' }
    ],
    typeNotes: 'A tightly tracked grotesque for headlines, paired with an italic serif for warmth.',
    relatedServices: ['brand-creative', 'web-digital']
  },
  {
    slug: 'forma',
    code: 'F—02',
    title: 'Forma',
    summary: 'A digital home for considered objects.',
    categories: ['digital', 'product'],
    disciplines: ['Web design', 'E-commerce', 'Digital experience'],
    layout: 'standard',
    sector: 'Homeware retail (fictional)',
    description:
      'A considered e-commerce concept for a fictional homeware label, balancing calm product storytelling with a clean, useful shopping experience.',
    brief:
      'Picture a small homeware maker whose products are made slowly and in small batches. The online shop has to feel as considered as the objects while still making it effortless to browse, compare and buy.',
    approach: [
      'We let the products lead. Generous space, soft natural tones and a restrained type palette give every object room to breathe, with editorial stories placed alongside the shop rather than hidden in a blog.',
      'Product pages explain materials, making and care in plain language, then get out of the way at the point of purchase. Navigation is shallow: Objects, Journal, About.',
      'The study also considers the practical side — a product data structure that keeps variants, stock and care notes consistent, so the shop is easy for a small team to manage.'
    ],
    deliverables: [
      'Experience strategy',
      'Design system and components',
      'Shop, product and journal templates',
      'Content structure for products',
      'Responsive front-end prototype'
    ],
    palette: [
      { name: 'Sage', hex: '#C9D7C6' },
      { name: 'Linen', hex: '#F7F3E9' },
      { name: 'Forest', hex: '#293B2B' },
      { name: 'Clay', hex: '#D6A18A' }
    ],
    typeNotes: 'A calm sans-serif for interface text, with an italic serif to introduce stories.',
    relatedServices: ['web-digital', 'brand-creative']
  },
  {
    slug: 'pulse',
    code: 'P—03',
    title: 'Pulse',
    summary: 'Making complex work feel connected.',
    categories: ['product', 'digital'],
    disciplines: ['Product strategy', 'UX / UI', 'Web application'],
    layout: 'standard',
    sector: 'Project management software (fictional)',
    description:
      'A fictional project-management product concept exploring how a focused interface can make complex work feel more connected and understandable.',
    brief:
      'Consider a team juggling projects across spreadsheets, chat and three different tools. They need one place that shows what is happening, what is stuck and what is next — without becoming another tool to manage.',
    approach: [
      'We framed the product around rhythm rather than tasks: a weekly view of where work is flowing and where it is blocked, built from the signals a team already creates.',
      'The interface is deliberately quiet. One accent colour carries meaning, so the eye goes straight to what needs attention. Dense information is layered, revealed as you need it.',
      'The concept includes an integration map showing how Pulse would connect to existing tools through APIs, so teams can adopt it without abandoning what already works.'
    ],
    deliverables: [
      'Product strategy and framing',
      'User journeys and information architecture',
      'Interface design system',
      'Interactive prototype',
      'Integration and data model outline'
    ],
    palette: [
      { name: 'Night', hex: '#20202B' },
      { name: 'Pulse violet', hex: '#5B45F5' },
      { name: 'Lilac', hex: '#A49AFC' },
      { name: 'Lime signal', hex: '#D5F45B' }
    ],
    typeNotes: 'A geometric grotesque for data, with mono details for system information.',
    relatedServices: ['software-product', 'systems-transformation']
  },
  {
    slug: 'common-ground',
    code: 'C—04',
    title: 'Common Ground',
    summary: 'Giving a modern food idea roots.',
    categories: ['brand'],
    disciplines: ['Naming', 'Visual identity', 'Creative direction'],
    layout: 'wide',
    sector: 'Food & drink (fictional)',
    description:
      'A brand world for a fictional modern food business. The concept explores naming, visual identity and a warm, recognisable creative direction.',
    brief:
      'Imagine a food business built around seasonal produce and shared tables. It needs a name and identity that feel generous and grounded — never precious — across packaging, a shopfront and social channels.',
    approach: [
      'The name came first. "Common Ground" says shared tables and shared values in two plain words, and leaves room for the business to grow beyond a single place.',
      'The identity pairs heavy, compact lettering with a soft italic and organic leaf shapes. A circular seal works as a stamp on packaging, a sticker on bags and a sign above the door.',
      'Creative direction sets out warm, natural photography and a tone of voice that is friendly and direct, with a palette drawn from sun, soil and leaves.'
    ],
    deliverables: [
      'Naming exploration',
      'Verbal identity and tone of voice',
      'Logo, seal and graphic elements',
      'Packaging and signage concepts',
      'Creative direction guide'
    ],
    palette: [
      { name: 'Terracotta blush', hex: '#EDC9B0' },
      { name: 'Morning sun', hex: '#F7E4A4' },
      { name: 'Leaf', hex: '#789268' },
      { name: 'Soil', hex: '#272D21' }
    ],
    typeNotes: 'Heavy, compact display lettering with a soft italic serif counterpoint.',
    relatedServices: ['brand-creative']
  }
];

export function getProject(slug) {
  return projects.find(project => project.slug === slug);
}

export function getAdjacentProjects(slug) {
  const index = projects.findIndex(project => project.slug === slug);
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length]
  };
}
