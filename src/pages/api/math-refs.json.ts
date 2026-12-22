import type { APIRoute } from 'astro';
import { getAllMathRefs } from '@/lib/math-refs';
import { withBase } from '@/config/site';

export const GET: APIRoute = () => {
  const entries = getAllMathRefs();
  const payload: Record<string, (typeof entries)[number] & { href: string }> = {};

  for (const entry of entries) {
    payload[entry.id] = {
      ...entry,
      href: withBase(entry.routePath),
    };
  }

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
