import type { Metadata, Viewport } from 'next';
import { bodyFont, displayFont } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tomato Stock Generator',
  description: 'AI stock Icon & Background production tool — generate, preview, download.',
};

export const viewport: Viewport = {
  themeColor: '#EC4B2E',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
