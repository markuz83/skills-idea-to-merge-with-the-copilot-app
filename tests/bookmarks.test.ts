import { describe, expect, it } from 'vitest';
import { formatBookmark, normalizeUrl, parseBookmarks } from '../src/lib/bookmarks';

describe('bookmark helpers', () => {
  it('normalizes URLs with and without https to the same value', () => {
    expect(normalizeUrl('example.com')).toBe(normalizeUrl('https://example.com'));
  });

  it.each([
    ['', []],
    ['not json', []],
    ['{"url":"https://legacy.example"}', []],
    ['{"url":"https://example.com","slug":"legacy"}', []],
    ['[{"url":"https://good.example","slug":"mona-good"}, {"url":42,"slug":"bad"}]', [
      { url: 'https://good.example', slug: 'mona-good' },
    ]],
  ])('recovers safely from stored value %j', (raw, expected) => {
    expect(parseBookmarks(raw)).toEqual(expected);
  });

  it('formats a saved bookmark with the exact separator', () => {
    expect(formatBookmark({ url: 'https://www.example.com', slug: 'mona-7fk2' }))
      .toBe('https://www.example.com :: mona-7fk2');
  });
});
