/**
 * Site-wide settings and shared content.
 * Values read from NEXT_PUBLIC_* variables are inlined at build time.
 */

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.your-domain.com';

export const site = {
  name: 'Reyva',
  tagline: 'Make your next move matter.',
  description:
    'Reyva is a full-service creative and technology agency helping startups, SMEs and established businesses build brands, digital experiences and technology products.',
  url: rawSiteUrl.replace(/\/+$/, ''),
  locale: 'en_GB',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  formEndpoint: process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || ''
};

/** Build an absolute URL for a route path such as "/work/". */
export function absoluteUrl(path = '/') {
  return `${site.url}${path.startsWith('/') ? path : `/${path}`}`;
}

export const navigation = [
  { href: '/work/', label: 'Work', index: '01' },
  { href: '/services/', label: 'Services', index: '02' },
  { href: '/studio/', label: 'Studio', index: '03' }
];

export const toplineWords = ['One part creative', 'One part technology', 'All forward'];

export const tickerWords = [
  'Brand thinking',
  'Digital craft',
  'Product engineering',
  'Systems that work',
  'Future focus'
];

export const processSteps = [
  {
    index: '01',
    verb: 'Listen',
    title: 'Discover',
    symbol: 'listen',
    body: 'We get into the details: your goals, your people, the problem and what success should look like.',
    detail: [
      'Workshops and conversations with the people closest to the problem',
      'A review of what exists today — brand, product, tools and data',
      'A shared definition of success before anything is designed'
    ]
  },
  {
    index: '02',
    verb: 'Think',
    title: 'Define',
    symbol: 'think',
    body: 'We find the opportunity, shape the plan and agree on the right direction before we make.',
    detail: [
      'Strategy, positioning or product framing, depending on the brief',
      'A clear scope, sequence and set of priorities',
      'Early concepts and prototypes to test the direction'
    ]
  },
  {
    index: '03',
    verb: 'Make',
    title: 'Create & build',
    symbol: 'make',
    body: 'Designers and developers work together to turn the direction into something real, useful and refined.',
    detail: [
      'Design and engineering in the same room, not a hand-off',
      'Regular reviews so you see progress, not just milestones',
      'Accessibility, performance and quality built in from the start'
    ]
  },
  {
    index: '04',
    verb: 'Move',
    title: 'Launch & evolve',
    symbol: 'move',
    body: 'We help you take it into the world, learn from what happens and keep making it better.',
    detail: [
      'Launch planning, handover and documentation',
      'Measurement set up around the goals agreed in Discover',
      'Ongoing support and iteration when you need it'
    ]
  }
];

export const audiences = [
  {
    index: '01',
    who: 'Startups',
    title: 'Starting something',
    body: "You have an idea, a new business or a product waiting to take shape. Let's build the foundations."
  },
  {
    index: '02',
    who: 'SMEs',
    title: 'Ready for the next stage',
    body: 'Your business is moving. Your brand, tools or digital experience need to catch up.'
  },
  {
    index: '03',
    who: 'Established businesses',
    title: 'Changing how things work',
    body: 'You need better systems, new capabilities or a partner to help make a bigger shift.'
  }
];

export const engagementModels = [
  {
    title: 'Projects',
    tag: 'DEFINED SCOPE',
    body: 'A clear goal, a clear scope and a dedicated team — from a new identity to a full product build.'
  },
  {
    title: 'Partnerships',
    tag: 'ONGOING',
    body: 'A longer-term creative and technical partner who keeps improving what you have and helps plan what comes next.'
  },
  {
    title: 'Alongside your team',
    tag: 'EMBEDDED',
    body: 'Specialist creative or technical capability working inside your existing team and workflow.'
  }
];

export const principles = [
  {
    title: 'Clarity before craft',
    body: 'We make sure we are solving the right problem before we start making things look and work beautifully.'
  },
  {
    title: 'Useful beats impressive',
    body: 'The best work earns its place by helping people do something — understand, choose, buy, connect, return.'
  },
  {
    title: 'Makers in one room',
    body: 'Strategists, designers and engineers work together from day one, so ideas survive contact with reality.'
  },
  {
    title: 'Built to keep moving',
    body: 'We build foundations that are easy to change, because launch day is a beginning, not a finish line.'
  }
];
