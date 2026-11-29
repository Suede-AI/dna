import Script from "next/script";
import Link from "next/link";
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { Header } from '@/components/header/Header';
import { Footer } from '@/components/footer/Footer';
import { GridMotif } from '@/components/chrome/GridMotif';
import { getStats } from '@/lib/manifest';
import { DNA_SOCIAL_IMAGE } from '@/lib/seo/social-metadata';
import { keywordsFor } from '@/lib/seo/keywords';
import './globals.css';

const stats = getStats();

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dna.suedeai.ai';

const defaultDescription = `A compilation archive of guitarists' rigs and signal chains. ${stats.totalRigs} documented setups from ${stats.totalArtists} artists, ${stats.yearMin}–${stats.yearMax}, indexed by year and player.`;

export const metadata: Metadata = {
  icons: { icon: "/favicon.svg" },
  metadataBase: new URL(SITE_URL),
  title: { default: 'Suede DNA: Guitar Rig Archive of Signal Chains', template: '%s · Suede DNA' },
  description: defaultDescription,
  keywords: keywordsFor('/'),
  authors: [{ name: 'Jason Colapietro', url: 'https://suedeai.ai/founder' }],
  creator: 'Jason Colapietro',
  publisher: 'Suede',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Suede DNA',
    title: 'Suede DNA: Guitar Rig Archive of Signal Chains',
    description: defaultDescription,
    images: [DNA_SOCIAL_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Suede DNA: Guitar Rig Archive of Signal Chains',
    description: defaultDescription,
    site: '@AISUEDE',
    creator: '@johnnysuede',
    images: [DNA_SOCIAL_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: { canonical: SITE_URL },
};

// Canonical @ids mirror suedeai.ai/#organization and suedeai.ai/founder#person
// so search engines merge this site's entities into the shared Suede graph.
const SUEDE_ORG_ID = 'https://suedeai.ai/#organization';
const JASON_PERSON_ID = 'https://suedeai.ai/founder#person';

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Suede DNA',
      url: SITE_URL,
      description: defaultDescription,
      publisher: { '@id': SUEDE_ORG_ID },
      creator: { '@id': JASON_PERSON_ID },
    },
    {
      "alternateName": ["Suede AI","Suede Labs","Suede Labs AI"],
      "parentOrganization": {"@type":"Organization","@id":"https://jcinvestmentgroup.ventures/#organization","name":"JC Investment Group LLC","url":"https://jcinvestmentgroup.ventures/"},
      "address": {"@type":"PostalAddress","streetAddress":"138 Victorian Lane","addressLocality":"Jupiter","addressRegion":"FL","postalCode":"33458","addressCountry":"US"},
      "hasMerchantReturnPolicy": {"@type":"MerchantReturnPolicy","@id":"https://suedeai.ai/terms#money-back-policy","name":"90-day money-back policy","returnPolicyCategory":"https://schema.org/MerchantReturnFiniteReturnWindow","merchantReturnDays":90,"returnFees":"https://schema.org/FreeReturn","refundType":"https://schema.org/FullRefund","merchantReturnLink":"https://suedeai.ai/terms#money-back-policy"},

      '@type': 'Organization',
      '@id': SUEDE_ORG_ID,
      name: 'Suede',
      url: 'https://suedeai.ai',
      foundingDate: '2024',
      sameAs: [
        'https://suedeai.org/',
        'https://github.com/Suede-AI',
        'https://x.com/AISUEDE',
        'https://www.crunchbase.com/organization/suede-labs-ai',
        'https://www.linkedin.com/company/suede-labs',
        'https://www.wikidata.org/wiki/Q141169484',
      ],
      founder: { '@id': JASON_PERSON_ID },
    },
    {
      '@type': 'Person',
      '@id': JASON_PERSON_ID,
      name: 'Jason Colapietro',
      alternateName: 'Johnny Suede',
      url: 'https://suedeai.ai/founder',
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <Link href="/#archive" className="skip-link mono-label">SKIP TO ARCHIVE</Link>
        <GridMotif />
        <Header />
        {children}
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      <nav aria-label="Site reference" style={{ padding: "1rem", textAlign: "center", fontSize: "0.875rem" }}><Link href="/ai-instructions" prefetch={false}>AI Instructions</Link></nav>
        {/* Light · Dark · AI agent view switch shared by every Suede site (suedeai.ai/agent-view.js). */}
        <Script src="https://suedeai.ai/agent-view.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
