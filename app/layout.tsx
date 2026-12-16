import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import StructuredData from '@/components/StructuredData';
import I18nProvider from '@/components/I18nProvider';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});

const TITLE = 'Black Mental Health Week Ottawa 2027';
const DESCRIPTION =
  "Black Mental Health Week Ottawa 2027, a week-long series of events on this year's theme: Mental Health Across Identities, Life Stages and Sectors. Launch Day: March 1, 2027, Ottawa Conference and Event Centre.";

export const metadata: Metadata = {
  title: {
    default: TITLE,
    template: '%s | OBMHC',
  },
  description: DESCRIPTION,
  keywords: ['mental health', 'Black community', 'Ottawa', 'mental health awareness', 'OBMHC', 'Ottawa Black Mental Health Coalition', 'mental wellness', 'community health'],
  authors: [{ name: 'Ottawa Black Mental Health Coalition' }],
  creator: 'Ottawa Black Mental Health Coalition',
  publisher: 'Ottawa Black Mental Health Coalition',
  metadataBase: new URL('https://bmhw2026.vercel.app'),
  alternates: {
    canonical: '/',
    languages: {
      'en-CA': '/',
      'fr-CA': '/?lang=fr',
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://bmhw2026.vercel.app',
    siteName: TITLE,
    images: [
      {
        url: '/assets/images/og-banner-2027.jpg',
        width: 1200,
        height: 630,
        alt: 'Black Mental Health Week Ottawa 2027 / Semaine de la santé mentale des Noir.e.s d\'Ottawa 2027',
      },
    ],
    locale: 'en_CA',
    alternateLocale: 'fr_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/assets/images/og-banner-2027.jpg'],
    creator: '@OBMHC',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="alternate" hrefLang="en" href="https://bmhw2026.vercel.app" />
        <link rel="alternate" hrefLang="fr" href="https://bmhw2026.vercel.app?lang=fr" />
        <link rel="alternate" hrefLang="x-default" href="https://bmhw2026.vercel.app" />
        <StructuredData />
      </head>
      <body className={inter.className}>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
