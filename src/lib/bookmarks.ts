export type Bookmark = {
  url: string;
  slug: string;
};

const BASE62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function normalizeUrl(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const withProtocol = /^[a-z][a-z\d+\-.]*:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const url = new URL(withProtocol);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    return url.href;
  } catch {
    return null;
  }
}

export function parseBookmarks(raw: string | null): Bookmark[] {
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(isBookmark);
  } catch {
    return [];
  }
}

function isBookmark(value: unknown): value is Bookmark {
  if (!value || typeof value !== 'object') return false;

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.url === 'string' &&
    candidate.url.length > 0 &&
    typeof candidate.slug === 'string' &&
    candidate.slug.length > 0
  );
}

function toBase62(value: number): string {
  let remainder = Math.max(0, Math.floor(value));
  let result = '';

  do {
    result = BASE62[remainder % 62] + result;
    remainder = Math.floor(remainder / 62);
  } while (remainder > 0);

  return result;
}

export function generateSlug(existing: Bookmark[], seed = Date.now()): string {
  const used = new Set(existing.map((bookmark) => bookmark.slug));
  let candidate = `mona-${toBase62(seed)}`;
  let suffix = 0;

  while (used.has(candidate)) {
    suffix += 1;
    candidate = `mona-${toBase62(seed + suffix)}`;
  }

  return candidate;
}

export function formatBookmark(bookmark: Bookmark): string {
  return `${bookmark.url} :: ${bookmark.slug}`;
}
