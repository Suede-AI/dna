import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { size } from '@/app/opengraph-image';
import { getStats } from '@/lib/manifest';
import { DNA_SOCIAL_IMAGE } from '@/lib/seo/social-metadata';

const METADATA_PAGES = [
  'src/app/docs/page.tsx',
  'src/app/docs/search-and-filters/page.tsx',
  'src/app/docs/what-is-suede-dna/page.tsx',
  'src/app/docs/sourcing-and-verification/page.tsx',
  'src/app/docs/faq/page.tsx',
  'src/app/articles/page.tsx',
  'src/app/articles/rig-archaeology-and-the-ear-trained-player/page.tsx',
  'src/app/articles/the-unsung-link/page.tsx',
  'src/app/articles/shred-signal-and-the-virtuoso-rig/page.tsx',
  'src/app/articles/building-a-tone-over-a-career/page.tsx',
  'src/app/articles/the-guitar-rig-diagram-as-a-documentary-form/page.tsx',
] as const;

describe('Suede DNA social metadata', () => {
  it('describes the archive card on the static citation guide with the same figures as the image', () => {
    const html = readFileSync(resolve(process.cwd(), 'public/ai-instructions.html'), 'utf8');
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const { totalRigs, totalArtists, yearMin, yearMax } = getStats();
    const alt = `Suede DNA’s “Signal Chains, Archived” card lists ${totalRigs} rigs, ${totalArtists} artists and the years ${yearMin}–${yearMax}.`;
    const image = 'https://dna.suedeai.ai/opengraph-image';
    for (const [attribute, key, content] of [
      ['property', 'og:image', image],
      ['property', 'og:image:alt', alt],
      ['property', 'og:image:width', String(size.width)],
      ['property', 'og:image:height', String(size.height)],
      ['name', 'twitter:image', image],
      ['name', 'twitter:image:alt', alt],
    ]) {
      const tags = doc.querySelectorAll(`meta[${attribute}="${key}"]`);
      expect(Array.from(tags, (tag) => tag.getAttribute('content')), key).toEqual([content]);
    }
  });

  it('links the static guide to the archive icon without a fallback request', () => {
    const html = readFileSync(resolve(process.cwd(), 'public/ai-instructions.html'), 'utf8');
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const icons = doc.head.querySelectorAll('link[rel="icon"][type="image/svg+xml"]');
    expect(Array.from(icons, (icon) => icon.getAttribute('href'))).toEqual(['/favicon.svg']);
    expect(readFileSync(resolve(process.cwd(), 'public/favicon.svg'), 'utf8')).toContain('<svg');
  });

  it('defines a share card at the required dimensions', () => {
    expect(DNA_SOCIAL_IMAGE).toMatchObject({
      url: '/dna-social-card.webp',
      width: 1200,
      height: 630,
    });
  });

  it.each(METADATA_PAGES)('%s keeps the shared card when metadata is replaced', (path) => {
    const source = readFileSync(resolve(process.cwd(), path), 'utf8');

    expect(source).toContain("from '@/lib/seo/social-metadata'");
    expect(source).toContain('images: [DNA_SOCIAL_IMAGE]');
    expect(source).toContain("card: 'summary_large_image'");
    expect(source).toContain('images: [DNA_SOCIAL_IMAGE.url]');
  });
});
