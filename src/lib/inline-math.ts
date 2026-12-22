import katex from 'katex';
import { latexMacros } from '@/config/latex-macros';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Renders inline `$ ... $` KaTeX math inside string props such as `title`
 * on <Theorem>, <Definition>, <Note>, etc.
 */
export function renderInlineMath(text: string): string {
  if (!text.includes('$')) return escapeHtml(text);

  const parts: string[] = [];
  const regex = /\$([^$]+)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(escapeHtml(text.slice(lastIndex, match.index)));
    }
    const expr = match[1].trim();
    try {
      parts.push(
        katex.renderToString(expr, {
          macros: { ...latexMacros },
          throwOnError: false,
          strict: false,
          trust: true,
        }),
      );
    } catch {
      parts.push(escapeHtml(match[0]));
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(escapeHtml(text.slice(lastIndex)));
  }

  return parts.join('');
}
