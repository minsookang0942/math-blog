export const SITE = {
  title: "Minsoo's Math Blog",
  description: 'Personal lecture notes on pure mathematics and AI research.',
  author: 'Minsoo',
  lang: 'en',
} as const;

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}
