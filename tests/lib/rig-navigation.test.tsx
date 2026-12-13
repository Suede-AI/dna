import { fireEvent, render } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import ArtistPage from '@/app/[artist-slug]/page';
import ArticlePage from '@/app/articles/entity-seo-lessons-from-a-guitar-rig-archive/page';
import { Footer } from '@/components/footer/Footer';
import { RigCard } from '@/components/grid/RigCard';
import { HeroSpecimenDeck } from '@/components/hero/HeroSpecimenDeck';
import { getAllArtists, getRigsByArtistSlug } from '@/lib/manifest';

function markup(element: React.ReactElement) {
  const template = document.createElement('template');
  template.innerHTML = renderToStaticMarkup(element);
  return template.content;
}

function artistPage(slug: string) {
  return ArtistPage({ params: Promise.resolve({ 'artist-slug': slug }) });
}

describe('public rig navigation', () => {
  it.each(getAllArtists())('links every diagram to its own section on /$slug', async ({ slug }) => {
    const page = markup(await artistPage(slug));
    const rigs = getRigsByArtistSlug(slug);
    const sections = Array.from(page.querySelectorAll('article[data-rig-index]'));
    const timeline = page.querySelectorAll('section[aria-label$="rig timeline"] a');
    const ids = Array.from(page.querySelectorAll('[id]'), (el) => el.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(sections).toHaveLength(rigs.length);
    expect(timeline).toHaveLength(rigs.length);
    const headings = sections.map((section) => section.querySelector('h2')?.textContent);
    const labels = Array.from(timeline, (link) => link.querySelector('img')?.alt);
    expect(new Set(headings).size).toBe(rigs.length);
    expect(new Set(labels).size).toBe(rigs.length);

    const seen = new Set<number>();
    rigs.forEach((rig, i) => {
      const section = sections[i];
      if (!seen.has(rig.year)) expect(section.id).toBe(`rig-${rig.year}`);
      seen.add(rig.year);
      expect(section.querySelector('h2')?.id).toBe(`${section.id}-heading`);
      expect(section.getAttribute('aria-labelledby')).toBe(`${section.id}-heading`);
      expect(section.querySelector(`a[href="${rig.src}"]`)).toBeTruthy();
      expect(timeline[i].getAttribute('href')).toBe(`#${section.id}`);
      const neighbors = [sections[i - 1], sections[i + 1]].filter(Boolean);
      expect(Array.from(section.querySelectorAll('nav a'), (a) => a.getAttribute('href')))
        .toEqual(neighbors.map((neighbor) => `#${neighbor.id}`));

      // A featured or filtered selection may contain only the later diagram.
      const card = markup(<RigCard rig={rig} index={0} />);
      const hero = markup(<HeroSpecimenDeck rigs={[rig]} />);
      for (const entry of [card, hero]) {
        expect(entry.querySelector('a')?.getAttribute('href')).toBe(`/${slug}#${section.id}`);
      }
    });
  });

  it('scrolls to the second 1998 diagram and saves its own hash on timeline click', async () => {
    const { container } = render(await artistPage('swervedriver-adam-franklin'));
    const second = container.querySelectorAll('article[data-rig-index]')[1];
    const scroll = vi.spyOn(second, 'scrollIntoView');
    try {
      fireEvent.click(container.querySelectorAll('section[aria-label$="rig timeline"] a')[1]);
      expect(scroll).toHaveBeenCalledOnce();
      expect(location.hash).toBe(`#${second.id}`);
      expect(location.hash).toBe('#rig-1998-2');
    } finally {
      scroll.mockRestore();
      history.replaceState(null, '', '/');
    }
  });
});

it.each([['footer', <Footer />], ['entity SEO article', <ArticlePage />]] as const)(
  'links to the free GEO audit from the %s',
  (_, element) => {
    const fragment = markup(element);
    const link = fragment.querySelector('a[href="https://suedeai.agency/audit"]');
    expect(link?.textContent ?? '').toMatch(/free GEO audit/i);
    expect(fragment.querySelector('a[href^="https://optimize.suedeai.ai"]')).toBeNull();
  },
);
