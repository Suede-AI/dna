import { describe, expect, it } from 'vitest';
import { GET as agentsMd } from '@/app/agents.md/route';
import { GET as llmsTxt } from '@/app/llms.txt/route';
import nextConfig from '../../next.config';

describe('/agents.md', () => {
  it('serves the llms.txt body as noindex Markdown', async () => {
    const res = agentsMd();
    expect(await res.text()).toBe(await llmsTxt().text());
    expect(res.headers.get('Content-Type')).toBe('text/markdown; charset=utf-8');
    expect(res.headers.get('X-Robots-Tag')).toBe('noindex');
  });

  it('rewrites /AGENTS.md to /agents.md', async () => {
    const rewrites = await nextConfig.rewrites?.();
    expect(rewrites).toContainEqual({ source: '/AGENTS.md', destination: '/agents.md' });
  });
});
