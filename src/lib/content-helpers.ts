import type { CollectionEntry } from 'astro:content';

export function getChapterSlug(entry: CollectionEntry<'math'>): string {
  const clean = entry.id.replace(/\.(md|mdx)$/, '');
  const parts = clean.split('/');
  return parts[parts.length - 1];
}

export function getMathNoteUrl(entry: CollectionEntry<'math'>): string {
  const slug = getChapterSlug(entry);
  return `/math/${entry.data.branch}/${entry.data.course}/${slug}`;
}

export function getAiNoteSlug(entry: CollectionEntry<'ai'>): string {
  return entry.id.replace(/\.(md|mdx)$/, '');
}

export function formatDate(date?: Date): string {
  if (!date) return '';
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}
