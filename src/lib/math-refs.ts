import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkMdx from 'remark-mdx';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';
import rehypeKatex from 'rehype-katex';
import rehypeStringify from 'rehype-stringify';
import { visit } from 'unist-util-visit';
import { latexMacros } from '@/config/latex-macros';
import { COURSE_MAP } from '@/config/curriculum';
import { NUMBERED_MATH_BLOCKS } from '@/plugins/remark-math-blocks';
import { renderInlineMath } from '@/lib/inline-math';

export interface MathRefEntry {
  id: string;
  kind: string;
  number: string;
  title?: string;
  titleHtml?: string;
  shortLabel: string;
  fullLabel: string;
  fullLabelHtml: string;
  /** Route path without base prefix, e.g. /math/analysis/real-analysis/01-measure#lem-fatou */
  routePath: string;
  sourceType: 'math' | 'ai';
  sourceName: string;
  pageTitle: string;
  html: string;
}

interface RawExtractedBlock {
  id: string;
  kind: string;
  number: string;
  title?: string;
  shortLabel: string;
  fullLabel: string;
  routePath: string;
  sourceType: 'math' | 'ai';
  sourceName: string;
  pageTitle: string;
  rawBody: string;
}

const CONTENT_ROOT = path.resolve(process.cwd(), 'src/content');

function walkFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (entry.isFile() && /\.(md|mdx)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results.sort();
}

function getStringAttr(node: any, name: string): string | undefined {
  const attr = node.attributes?.find(
    (a: any) => a.type === 'mdxJsxAttribute' && a.name === name,
  );
  if (!attr) return undefined;
  if (typeof attr.value === 'string') return attr.value;
  return undefined;
}

function computeRoutePath(
  filePath: string,
  sourceType: 'math' | 'ai',
  frontmatter: Record<string, any>,
): string {
  const baseDir = path.join(CONTENT_ROOT, sourceType);
  const rel = path
    .relative(baseDir, filePath)
    .replace(/\\/g, '/')
    .replace(/\.(md|mdx)$/, '');

  if (sourceType === 'ai') {
    return `/ai/${rel}`;
  }

  const parts = rel.split('/');
  if (parts.length >= 3) {
    return `/math/${parts.join('/')}`;
  }
  const branch = frontmatter.branch || 'algebra';
  const course = frontmatter.course || 'course';
  const slug = parts[parts.length - 1];
  return `/math/${branch}/${course}/${slug}`;
}

function dedent(text: string): string {
  const lines = text.replace(/^\n+|\n+$/g, '').split('\n');
  const indents = lines
    .filter((l) => l.trim().length > 0)
    .map((l) => l.match(/^[ \t]*/)?.[0].length ?? 0);
  const minIndent = indents.length > 0 ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(minIndent)).join('\n');
}

// IMPORTANT: remarkMath must be included alongside remarkMdx so `{...}` inside
// LaTeX formulas ($...$, $$...$$) is tokenized as math rather than JSX expressions.
const mdxParser = unified().use(remarkParse).use(remarkMath).use(remarkMdx);
const htmlRenderer = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeKatex, {
    macros: latexMacros,
    strict: false,
    trust: true,
  })
  .use(rehypeStringify, { allowDangerousHtml: true });

let cachedMap: Map<string, MathRefEntry> | null = null;

function buildMathRefIndex(): Map<string, MathRefEntry> {
  const rawBlocks: RawExtractedBlock[] = [];

  for (const sourceType of ['math', 'ai'] as const) {
    const dir = path.join(CONTENT_ROOT, sourceType);
    const files = walkFiles(dir);

    for (const filePath of files) {
      const source = fs.readFileSync(filePath, 'utf-8');
      const parsed = matter(source);
      const fm = parsed.data || {};
      const body = parsed.content;

      let tree: any;
      try {
        tree = mdxParser.parse(body);
      } catch (err) {
        console.warn(`[math-refs] Failed to parse ${filePath}:`, err);
        continue;
      }

      const chapter = typeof fm.chapter === 'number' ? fm.chapter : undefined;
      const baseRoute = computeRoutePath(filePath, sourceType, fm);
      const courseMeta = fm.course ? COURSE_MAP[fm.course] : undefined;
      const sourceName =
        sourceType === 'math'
          ? courseMeta?.title || fm.course || 'Mathematics'
          : fm.category || 'AI Notes';
      const pageTitle = fm.title || path.basename(filePath);

      let counter = 0;

      visit(tree, (node: any) => {
        if (
          (node.type !== 'mdxJsxFlowElement' && node.type !== 'mdxJsxTextElement') ||
          !node.name ||
          !NUMBERED_MATH_BLOCKS.has(node.name)
        ) {
          return;
        }

        counter += 1;
        const explicitNumber = getStringAttr(node, 'number');
        const num =
          explicitNumber ??
          (typeof chapter === 'number' ? `${chapter}.${counter}` : `${counter}`);

        const id = getStringAttr(node, 'id');
        if (!id) return;

        const title = getStringAttr(node, 'title');
        const shortLabel = `${node.name} ${num}`;
        const fullLabel = title ? `${shortLabel} (${title})` : shortLabel;

        let rawBody = '';
        if (Array.isArray(node.children) && node.children.length > 0) {
          const first = node.children[0];
          const last = node.children[node.children.length - 1];
          const startOffset = first?.position?.start?.offset;
          const endOffset = last?.position?.end?.offset;
          if (typeof startOffset === 'number' && typeof endOffset === 'number') {
            rawBody = dedent(body.slice(startOffset, endOffset));
          }
        }

        rawBlocks.push({
          id,
          kind: node.name,
          number: num,
          title,
          shortLabel,
          fullLabel,
          routePath: `${baseRoute}#${id}`,
          sourceType,
          sourceName,
          pageTitle,
          rawBody,
        });
      });
    }
  }

  const labelById = new Map<string, string>();
  for (const b of rawBlocks) {
    labelById.set(b.id, b.shortLabel);
  }

  const map = new Map<string, MathRefEntry>();

  for (const b of rawBlocks) {
    const sanitized = b.rawBody
      .replace(
        /<Ref\s+[^>]*id=["']([^"']+)["'][^>]*\/>/g,
        (_m, targetId: string) =>
          `<strong class="ref-inline-resolved">${labelById.get(targetId) ?? targetId}</strong>`,
      )
      .replace(
        /<Ref\s+[^>]*id=["']([^"']+)["'][^>]*>([\s\S]*?)<\/Ref>/g,
        (_m, _targetId: string, inner: string) =>
          `<strong class="ref-inline-resolved">${inner.trim()}</strong>`,
      );

    let html = '';
    try {
      html = String(htmlRenderer.processSync(sanitized));
    } catch {
      html = `<p>${sanitized}</p>`;
    }

    const titleHtml = b.title ? renderInlineMath(b.title) : undefined;
    const fullLabelHtml = titleHtml
      ? `${b.shortLabel} (${titleHtml})`
      : b.shortLabel;

    map.set(b.id, {
      id: b.id,
      kind: b.kind,
      number: b.number,
      title: b.title,
      titleHtml,
      shortLabel: b.shortLabel,
      fullLabel: b.fullLabel,
      fullLabelHtml,
      routePath: b.routePath,
      sourceType: b.sourceType,
      sourceName: b.sourceName,
      pageTitle: b.pageTitle,
      html,
    });
  }

  return map;
}

export function getMathRefIndex(): Map<string, MathRefEntry> {
  if (import.meta.env.DEV || !cachedMap) {
    cachedMap = buildMathRefIndex();
  }
  return cachedMap;
}

export function getMathRef(id: string): MathRefEntry | undefined {
  return getMathRefIndex().get(id);
}

export function getAllMathRefs(): MathRefEntry[] {
  return Array.from(getMathRefIndex().values());
}
