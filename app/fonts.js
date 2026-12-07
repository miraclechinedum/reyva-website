import { DM_Mono, DM_Sans, Space_Grotesk } from 'next/font/google';

// next/font downloads these at BUILD time and serves them from /_next/static,
// so the exported site makes no runtime requests to Google Fonts.
export const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap'
});

export const body = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap'
});

export const mono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap'
});
