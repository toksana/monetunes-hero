/**
 * Inline script, rendered as the last element of <head>, that removes every
 * non-element node (comments, text) from <head> before React hydrates.
 *
 * Why: React hydrates the whole document, and an extra comment or text node in
 * <head> is a hydration mismatch (React error 418), after which React throws
 * away the pre-rendered markup and re-renders the page on the client. Hosts
 * inject such nodes: Netlify adds "\n<!-- This site is hosted on Netlify -->"
 * after <meta charset> (a whitespace text node plus a comment). React never
 * renders comments or text into <head>, so removing them is safe. Injected
 * elements (scripts, styles) are left alone: React 19 skips those itself.
 */
export const CLEAN_HEAD_SCRIPT =
  'for(const n of Array.from(document.head.childNodes))if(n.nodeType!==1)n.remove();';
