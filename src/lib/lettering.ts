import type { CSSProperties } from 'react';

/** The words between *asterisks* are set as wide as the screen: CSS sizes them from their number of letters. */
export function wide(title: string): { className: string; style: CSSProperties } {
  const words = /\*([^*]+)\*/.exec(title)?.[1] ?? '';
  const longest = Math.max(0, ...words.split(/\s+/).map((w) => w.length));
  return {
    className: words ? '' : ' is-plain',
    style: { '--letters': Math.max(words.length, 4), '--longest': Math.max(longest, 4) } as CSSProperties,
  };
}
