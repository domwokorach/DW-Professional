/** Parse a URL, returning null for anything malformed instead of throwing. */
export function parseUrl(value: string): URL | null {
  try {
    return new URL(value);
  } catch {
    return null;
  }
}

/** Every http(s) URL found in free text, parsed. Trailing punctuation is not part of a URL. */
export function urlsIn(text: string): URL[] {
  const found = text.match(/https?:\/\/[^\s"'<>)]+/g) ?? [];
  return found.map((raw) => parseUrl(raw.replace(/[.,;:]+$/, ''))).filter((u): u is URL => u !== null);
}

/** True only when the URL is https, on exactly this hostname, with exactly this path (default: the root). */
export function isHttpsUrlOn(value: string, hostname: string, pathname = '/'): boolean {
  const url = parseUrl(value);
  return url !== null && url.protocol === 'https:' && url.hostname === hostname && url.pathname === pathname;
}

/** True when any URL in the text is https, on exactly this hostname, with exactly this path. */
export function textLinksTo(text: string, hostname: string, pathname = '/'): boolean {
  return urlsIn(text).some((u) => u.protocol === 'https:' && u.hostname === hostname && u.pathname === pathname);
}
