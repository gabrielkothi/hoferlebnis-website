/**
 * Plain text from TinaCMS rich-text content (the `body` field), e.g. for meta data.
 * The value comes from the content API, so it is treated as unknown and checked here.
 */

const blockTypes = new Set(['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'blockquote']);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function collect(node: unknown, parts: string[]): void {
  if (!isRecord(node)) return;
  if (typeof node.text === 'string') parts.push(node.text);
  if (Array.isArray(node.children)) {
    for (const child of node.children) collect(child, parts);
  }
  if (typeof node.type === 'string' && blockTypes.has(node.type)) parts.push(' ');
}

/** All text of a rich-text tree in one line, whitespace collapsed; empty string if none. */
export function richTextToPlain(content: unknown): string {
  const parts: string[] = [];
  collect(content, parts);
  return parts.join('').replace(/\s+/g, ' ').trim();
}
