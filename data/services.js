/**
 * Reyva's four service pillars.
 * `formValue` must match an option in data/contact.js so service CTAs can
 * pre-select the project type on the contact page.
 */

export const servicePillars = [
  {
    id: 'brand-creative',
    number: '01',
    title: 'Brand & Creative',
    shortTitle: 'Brand & creative',
    summary: 'Find your voice. Make it unmistakable.',
    description:
      'We create clear, distinctive brands that give people a reason to care — and give your business a point of view.',
    cta: 'Build a brand',
    accent: 'lime',
    formValue: 'brand',
    services: [
      {
        name: 'Brand strategy',
        body: 'Positioning, audience and purpose — the thinking that makes every later decision easier.'
      },
      {
        name: 'Naming and messaging',
        body: 'Names, taglines and messaging frameworks that say what you do and why it matters.'
      },
      {
        name: 'Visual identity',
        body: 'Logos, type, colour and graphic systems designed to stay recognisable everywhere they appear.'
      },
      {
        name: 'Creative direction',
        body: 'A clear creative point of view across photography, illustration, tone and campaigns.'
      },
      {
        name: 'Campaigns and content',
        body: 'Ideas and assets for launches, campaigns and always-on channels.'
      },
      {
        name: 'Motion and graphic design',
        body: 'Animated identities, explainers and graphics that bring the brand to life on screen.'
      }
    ]
  },
  {
    id: 'web-digital',
    number: '02',
    title: 'Web & Digital Experiences',
    shortTitle: 'Web & digital',
    summary: 'Give your business a better digital home.',
    description:
      'We design and develop digital experiences that are intuitive, distinctive and built to help people take the next step.',
    cta: 'Create an experience',
    accent: 'violet',
    formValue: 'web',
    services: [
      {
        name: 'Website design and development',
        body: 'Fast, accessible websites designed and engineered by the same team.'
      },
      {
        name: 'Corporate websites',
        body: 'Clear, credible sites for organisations with many audiences and a lot to say.'
      },
      {
        name: 'E-commerce',
        body: 'Shops that make products look their best and make buying them effortless.'
      },
      {
        name: 'Landing pages',
        body: 'Focused pages for launches and campaigns, built to be quick to ship and easy to test.'
      },
      {
        name: 'Content platforms',
        body: 'Structured content and editing tools your team can actually manage.'
      },
      {
        name: 'UX/UI design',
        body: 'Research, journeys, interface design and prototypes grounded in how people really behave.'
      }
    ]
  },
  {
    id: 'software-product',
    number: '03',
    title: 'Software & Product Development',
    shortTitle: 'Software & products',
    summary: 'Turn a big idea into something people can use.',
    description:
      'From an early product idea to a platform that powers daily operations, we shape, build and improve useful technology.',
    cta: 'Build a product',
    accent: 'orange',
    formValue: 'software',
    services: [
      {
        name: 'Web applications',
        body: 'Robust browser-based applications for customers, partners or internal teams.'
      },
      {
        name: 'Mobile applications',
        body: 'iOS and Android apps designed around the moments people reach for their phone.'
      },
      {
        name: 'SaaS platforms',
        body: 'Multi-customer products with the accounts, billing and admin foundations they need.'
      },
      {
        name: 'Custom software',
        body: 'Tools built around the way your business works, rather than the other way round.'
      },
      {
        name: 'APIs and integrations',
        body: 'Reliable connections between your product, your data and the services you rely on.'
      },
      {
        name: 'Product strategy',
        body: 'Framing, prioritisation and roadmaps that keep the build focused on what matters.'
      }
    ]
  },
  {
    id: 'systems-transformation',
    number: '04',
    title: 'Systems & Digital Transformation',
    shortTitle: 'Systems & transformation',
    summary: 'Make the moving parts work better together.',
    description:
      'We help businesses simplify the complicated, connect their tools and create stronger foundations for what comes next.',
    cta: 'Make things work better',
    accent: 'paper',
    formValue: 'systems',
    services: [
      {
        name: 'Workflow automation',
        body: 'Fewer manual steps, fewer errors and more time for the work that needs people.'
      },
      {
        name: 'System integration',
        body: 'Connecting CRMs, finance, operations and product tools so information flows.'
      },
      {
        name: 'Technical consulting',
        body: 'Independent advice on architecture, platforms, build-versus-buy and technical risk.'
      },
      {
        name: 'Product optimisation',
        body: 'Improving the speed, usability and reliability of products you already have.'
      },
      {
        name: 'Digital transformation',
        body: 'Planning and delivering bigger changes to how your organisation works, one step at a time.'
      },
      {
        name: 'Ongoing technical support',
        body: 'Maintenance, monitoring and improvements after launch, so things keep working.'
      }
    ]
  }
];

export function getPillar(id) {
  return servicePillars.find(pillar => pillar.id === id);
}
