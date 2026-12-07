export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: 'Reyva — Creative & Technology Agency',
    short_name: 'Reyva',
    description: 'Make your next move matter.',
    start_url: '/',
    display: 'browser',
    background_color: '#f4f1ea',
    theme_color: '#f4f1ea',
    icons: [{ src: '/icons/reyva-mark.svg', sizes: 'any', type: 'image/svg+xml' }]
  };
}
