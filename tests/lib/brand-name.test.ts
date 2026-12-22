import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildLlmsTxt } from '@/lib/llms';

/**
 * The company is "Suede" (owner direction, 2026-11-21). "Suede AI" and
 * "Suede Labs" are current names (owner, 2026-12-21): they appear in public
 * copy only as the Organization's schema alternateName, the one name line in
 * each guide for AI engines, records of someone else's words, and (rule 2)
 * "Suede AI" in titles, the first FAQ and footers, in one of two exact forms
 * with Suede first: "Suede (Suede AI)" or "Suede (also known as Suede AI)".
 * Never "formerly" or "previously" about them, and never "Suede AI SEO".
 */
const NAME_LINE = 'Suede is also known as Suede AI and Suede Labs.';
const LABEL_FORM = 'Suede (Suede AI)';
const SENTENCE_FORM = 'Suede (also known as Suede AI)';
const COMPANY_ALIASES = '["Suede AI","Suede Labs"]';
const OLD_NAME = [/\bsuede[ \t]+(ai|labs)\b/i, /\bSuede(AI|Labs)\b(?![.\-/@])/];
const ALIAS_LIST = /"?alternateName"?:\s*\[[^\]]*\]/g;
const ALLOWED_LINE = [
  /Suede is also known as Suede AI and Suede Labs\./, // the name line
  /TechBullion reported that Suede Labs/, // press headline, quoted as published
  /searched for a Suede Labs AI review/, // the search query Google's Web Guide answered
];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return files(full);
    return /\.(tsx?|html|txt|xml|json|svg|md)$/.test(name) ? [full] : [];
  });
}

const PUBLIC_FILES = [...files(join(process.cwd(), 'src')), ...files(join(process.cwd(), 'public'))];

/** Match the keyword, then inspect a short window, so long lines never backtrack. */
function formerNameMentions(text: string): string[] {
  const hits: string[] = [];
  for (const match of text.matchAll(/\b(?:formerly|former names?|previously|started out as)\b/gi)) {
    const at = match.index ?? 0;
    const window = text.slice(Math.max(0, at - 160), at + 160);
    if (/\bSuede\s+(?:AI|Labs)\b/.test(window)) hits.push(window);
  }
  return hits;
}

describe('brand name', () => {
  it('public copy names the company Suede, not Suede AI or Suede Labs', () => {
    const hits: string[] = [];
    for (const file of PUBLIC_FILES) {
      const text = readFileSync(file, 'utf8').replace(ALIAS_LIST, '');
      text.split('\n').forEach((raw, i) => {
        if (ALLOWED_LINE.some((re) => re.test(raw))) return;
        // Rule 2's two exact forms are allowed; anything else still fails.
        const line = raw.split(LABEL_FORM).join(' ').split(SENTENCE_FORM).join(' ');
        if (OLD_NAME.some((re) => re.test(line))) hits.push(`${relative(process.cwd(), file)}:${i + 1}`);
      });
    }
    expect(hits).toEqual([]);
  });

  it('lists the company alternate names as exactly Suede AI, Suede Labs', () => {
    const lists: string[] = [];
    for (const file of PUBLIC_FILES) {
      for (const [list] of readFileSync(file, 'utf8').matchAll(ALIAS_LIST)) {
        if (!/Suede (AI|Labs)/.test(list)) continue;
        lists.push(list.replace(/^"?alternateName"?:\s*/, '').replace(/'/g, '"').replace(/\s*([[\],])\s*/g, '$1'));
      }
    }
    expect(lists.length).toBeGreaterThan(0);
    for (const list of lists) expect(list).toBe(COMPANY_ALIASES);
  });

  it('never calls Suede AI or Suede Labs a former name, and never writes Suede AI SEO', () => {
    for (const file of PUBLIC_FILES) {
      const text = readFileSync(file, 'utf8');
      const name = relative(process.cwd(), file);
      expect(formerNameMentions(text), name).toEqual([]);
      expect(text, name).not.toContain('Suede AI SEO');
    }
  });

  it('credits Suede (Suede AI) in the footer', () => {
    const footer = readFileSync(join(process.cwd(), 'src/components/footer/Footer.tsx'), 'utf8');
    expect(footer).toContain(`Built by ${LABEL_FORM} in West Palm Beach, Florida`);
  });

  it('carries the name line once in each guide for AI engines', () => {
    const guides = {
      '/llms.txt': buildLlmsTxt('https://dna.suedeai.ai'),
      'public/ai-instructions.html': readFileSync(join(process.cwd(), 'public/ai-instructions.html'), 'utf8'),
    };
    for (const [name, text] of Object.entries(guides)) {
      expect(text.split(NAME_LINE).length - 1, name).toBe(1);
    }
  });
});
