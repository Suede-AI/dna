import { buildLlmsTxt } from '@/lib/llms';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dna.suedeai.ai';

export const dynamic = 'force-static';

// Agents probe /agents.md. It serves the same body as /llms.txt, built by the same
// function, so the two cannot drift. noindex keeps it from competing with llms.txt.
// /AGENTS.md is rewritten here in next.config.ts.
export function GET(): Response {
  return new Response(buildLlmsTxt(SITE_URL), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'X-Robots-Tag': 'noindex',
    },
  });
}
