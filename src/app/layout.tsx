import type { Metadata } from 'next';
import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import { siteConfig } from '@/config/site.config';
import { BookingProvider } from '@/features/booking';
import { Navbar } from '@/features/navbar';
import { Footer } from '@/features/footer';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.websiteUrl),
  title: {
    default: `${siteConfig.studioName} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.studioName}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.studioName} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.websiteUrl,
    siteName: siteConfig.studioName,
    type: 'website',
    images: [
      {
        url: '/images/hero/hero-1.jpg',
        width: 1408,
        height: 768,
        alt: `${siteConfig.studioName} editorial photography`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.studioName} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ['/images/hero/hero-1.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body>
        <BookingProvider>
          <Navbar />
          {children}
          <Footer />
        </BookingProvider>
      </body>
    </html>
  );
}
