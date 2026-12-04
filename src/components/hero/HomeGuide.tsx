import Link from 'next/link';
import { getStats } from '@/lib/manifest';

// A short reading band between the hero and the compilation grid: what the
// archive holds, how to search it, and where to read further, in the words
// people search with (guitar rig rundown, signal chain, rig diagram). Every
// fact restates the manifest stats, the filter rail or the docs.
const LINK = 'text-white underline underline-offset-4 hover:text-[color:var(--color-signal)]';

export function HomeGuide() {
  const { totalRigs, totalArtists, yearMin, yearMax } = getStats();
  return (
    <section aria-labelledby="home-guide-heading" className="border-b hairline">
      <div className="mx-auto max-w-[var(--max-content)] px-6 py-12">
        <h2
          id="home-guide-heading"
          className="font-[820] text-white"
          style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', lineHeight: 1.1, letterSpacing: 'var(--tracking-tight)' }}
        >
          Guitar rig rundowns, {yearMin} to {yearMax}
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3 text-[color:var(--color-bone)] leading-relaxed">
          <div>
            <h3 className="mono-label text-white">WHAT THE ARCHIVE HOLDS</h3>
            <p className="mt-3">
              {totalRigs.toLocaleString()} guitar rig diagrams from {totalArtists.toLocaleString()} artists, each
              preserved whole with its year, its player and a link back to the Guitar Geek collection on the
              Internet Archive. Every artist page lines its rigs up in order, so you can follow one
              player&apos;s signal chain across a career.
            </p>
          </div>
          <div>
            <h3 className="mono-label text-white">HOW TO SEARCH IT</h3>
            <p className="mt-3">
              Search a guitarist or band, filter by decade, and sort A–Z or by year. Every search and filter
              lives in the URL, so a result list is a link you can share. The A–Z rail jumps straight to a
              letter. Start with the{' '}
              <Link className={LINK} href="/docs/search-and-filters">
                search and filters guide
              </Link>
              .
            </p>
          </div>
          <div>
            <h3 className="mono-label text-white">READ FURTHER</h3>
            <p className="mt-3">
              <Link className={LINK} href="/docs/faq">
                Guitar rig archive FAQ
              </Link>
              ,{' '}
              <Link className={LINK} href="/articles/gain-staging-lessons-from-famous-rig-diagrams">
                gain staging lessons from famous rig diagrams
              </Link>{' '}
              and{' '}
              <Link className={LINK} href="/articles">
                every Suede DNA article
              </Link>
              . Suede DNA is made by{' '}
              <a className={LINK} href="https://suedeai.ai">
                Suede
              </a>
              , which builds tools for guitarists and singers:{' '}
              <a className={LINK} href="https://suedeai.ai/music">
                browse every Suede music site
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
