import type { Metadata } from 'next';
import { HomeHero } from '@/components/hero/HomeHero';
import { HomeGuide } from '@/components/hero/HomeGuide';
import { CompilationGrid } from '@/components/grid/CompilationGrid';
import { JsonLd } from '@/components/seo/JsonLd';
import { getAllArtists, getAllRigs, getStats } from '@/lib/manifest';
import { homeJsonLd, homePageDescription, homePageTitle } from '@/lib/seo';
import { keywordsFor } from '@/lib/seo/keywords';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dna.suedeai.ai';

const stats = getStats();

export const metadata: Metadata = {
  title: { absolute: homePageTitle() },
  description: homePageDescription(stats),
  keywords: keywordsFor('/'),
  alternates: { canonical: '/' },
  openGraph: {
    title: homePageTitle(),
    description: homePageDescription(stats),
    url: SITE_URL,
    siteName: 'Suede DNA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: homePageTitle(),
    description: homePageDescription(stats),
  },
};

export default function HomePage() {
  const artists = getAllArtists();
  const rigs = getAllRigs();
  return (
    <main>
      <JsonLd data={homeJsonLd(SITE_URL, stats)} />
      <HomeHero />
      <HomeGuide />
      <CompilationGrid artists={artists} rigs={rigs} />
    </main>
  );
}
