import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';
import { Providers } from '../components/Providers';
import { PERSON, PROJECTS, SITE_URL } from '../data/site';
import './globals.css';

const TITLE = 'Amrut Gawade, software engineer in Mumbai';
const DESCRIPTION =
  'Amrut Gawade is a software engineer in Mumbai. Software Development Engineer at Health India TPA Services, building insurance systems in C# and .NET, and websites in React and Next.js.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: '%s | Amrut Gawade' },
  description: DESCRIPTION,
  applicationName: 'Amrut Gawade',
  authors: [{ name: PERSON.name, url: SITE_URL }],
  creator: PERSON.name,
  keywords: [
    'Amrut Gawade',
    'Amrut',
    'Gawade',
    'software engineer Mumbai',
    'software development engineer',
    'full-stack developer',
    'ASP.NET Core',
    'React',
    'Next.js',
    'portfolio',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    firstName: PERSON.first,
    lastName: PERSON.last,
    url: SITE_URL,
    siteName: 'Amrut Gawade',
    title: TITLE,
    description: DESCRIPTION,
    locale: 'en_IN',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Amrut Gawade, software engineer in Mumbai' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og.jpg'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#D6D7D6' },
    { media: '(prefers-color-scheme: dark)', color: '#16181B' },
  ],
  colorScheme: 'light dark',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: PERSON.name,
      givenName: PERSON.first,
      familyName: PERSON.last,
      url: SITE_URL,
      image: `${SITE_URL}/og.jpg`,
      jobTitle: PERSON.role,
      worksFor: { '@type': 'Organization', name: PERSON.company, url: PERSON.companyUrl },
      address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', addressCountry: 'IN' },
      knowsAbout: ['C#', 'ASP.NET Core', 'SQL Server', 'React', 'Next.js', 'TypeScript', 'Web development'],
      sameAs: PERSON.socials.filter((s) => s.label !== 'WhatsApp').map((s) => s.href),
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Amrut Gawade',
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: TITLE,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: { '@id': `${SITE_URL}/#person` },
      hasPart: PROJECTS.map((p) => ({ '@type': 'CreativeWork', name: p.name, url: `${SITE_URL}/work/${p.slug}` })),
    },
  ],
};

const GA_ID = 'G-YJ8W2M0JK8';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=zodiak@300,400&f[]=switzer@400,500&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-ink px-5 py-3 text-[15px] text-studio transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}
