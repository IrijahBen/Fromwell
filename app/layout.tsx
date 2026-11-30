import type { Metadata, Viewport } from 'next';
import './globals.css';

const siteUrl = process.env.SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: '30 Days to FormWell Abs | Home Workout Guide for Men',
  description:
    'Get a practical 30-day home fitness guide with structured ab workouts, exercise instructions, a Nigerian-food nutrition guide, a 7-day meal plan and progress trackers. ₦7,500.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: '30 Days to FormWell Abs',
    description:
      'A practical 30-day home fitness guide for men. Structured workouts, Nigerian-food nutrition guidance and progress tracking. Get your copy for ₦7,500.',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: '30 Days to FormWell Abs ebook cover' }],
  },
  twitter: { card: 'summary_large_image', title: '30 Days to FormWell Abs', images: ['/og.png'] },
};

export const viewport: Viewport = { themeColor: '#031433' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}
