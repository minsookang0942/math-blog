import { visit } from 'unist-util-visit';
import matter from 'gray-matter';

export const NUMBERED_MATH_BLOCKS = new Set([
  'Definition',
  'Theorem',
  'Lemma',
  'Proposition',
  'Corollary',
  'Example',
]);

interface MdxJsxAttribute {
  type: 'mdxJsxAttribute';
  name: string;
  value?: string | { type: string; value: string } | null;
}

interface MdxJsxNode {
  type: string;
  name?: string | null;
  attributes?: MdxJsxAttribute[];
}

export function remarkMathBlocks() {
  return (tree: any, file: any) => {
    let chapter: number | undefined = file?.data?.astro?.frontmatter?.chapter;

    if (chapter === undefined && typeof file?.value === 'string') {
      try {
        const parsed = matter(file.value);
        if (typeof parsed.data?.chapter === 'number') {
          chapter = parsed.data.chapter;
        }
      } catch {
        // Ignore frontmatter parse errors
      }
    }

    let counter = 0;

    visit(tree, (node: MdxJsxNode) => {
      if (
        (node.type !== 'mdxJsxFlowElement' && node.type !== 'mdxJsxTextElement') ||
        !node.name ||
        !NUMBERED_MATH_BLOCKS.has(node.name)
      ) {
        return;
      }

      const attrs = (node.attributes ??= []);
      const hasNumber = attrs.some(
        (attr) => attr.type === 'mdxJsxAttribute' && attr.name === 'number',
      );

      counter += 1;
      if (!hasNumber) {
        const autoNumber =
          typeof chapter === 'number' ? `${chapter}.${counter}` : `${counter}`;
        attrs.push({
          type: 'mdxJsxAttribute',
          name: 'number',
          value: autoNumber,
        });
      }
    });
  };
}
