import { Baloo_2, Nunito } from 'next/font/google';

// Playful rounded display font for the logo/headings.
export const displayFont = Baloo_2({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

// Friendly rounded body font.
export const bodyFont = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-body',
  display: 'swap',
});
