/**
 * Rules for `pnpm lint:tokens`: colors and primitive tokens may only appear in
 * app/app.css. Components use semantic Tailwind utilities (bg-canvas,
 * text-fg-muted, border-line/14 ...) or `var(--color-*)` in inline SVG.
 */

export interface TokenRule {
  id: string;
  pattern: RegExp;
  message: string;
}

export interface TokenViolation {
  ruleId: string;
  line: number;
  column: number;
  match: string;
  message: string;
}

export const IGNORE_COMMENT = 'lint-tokens-ignore';

export const TOKEN_RULES: readonly TokenRule[] = [
  {
    id: 'hex-color',
    // Not after `&` (HTML entity), a word char, or an anchor attribute (href="#add").
    pattern:
      /(?<![\w&/-])(?<!(?:href|to|id)=["'`])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g,
    message: 'Hex color literal. Use a semantic token from app/app.css.',
  },
  {
    id: 'color-function',
    pattern: /\b(?:rgba?|hsla?|hwb|oklch|oklab|lch|lab|color-mix)\(/g,
    message: 'Color function literal. Use a semantic token from app/app.css.',
  },
  {
    id: 'primitive-token',
    pattern: /--mt-[\w-]+/g,
    message: 'Primitive token (--mt-*) used outside app/app.css. Use a semantic token.',
  },
];

const lineAndColumn = (source: string, index: number): { line: number; column: number } => {
  const before = source.slice(0, index);
  const lastBreak = before.lastIndexOf('\n');
  return { line: before.split('\n').length, column: index - lastBreak };
};

const isIgnoredLine = (source: string, line: number): boolean =>
  source.split('\n')[line - 1]?.includes(IGNORE_COMMENT) ?? false;

export const findTokenViolations = (
  source: string,
  rules: readonly TokenRule[] = TOKEN_RULES,
): TokenViolation[] =>
  rules
    .flatMap((rule) =>
      [...source.matchAll(rule.pattern)].map((found) => ({
        ruleId: rule.id,
        match: found[0],
        message: rule.message,
        ...lineAndColumn(source, found.index),
      })),
    )
    .filter((violation) => !isIgnoredLine(source, violation.line))
    .sort((a, b) => a.line - b.line || a.column - b.column);
