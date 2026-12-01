// Vercel Deployment Protection bypass for the post-deploy smoke tests.
// The header is attached only when a secret is set AND the target is one of this project's own per-deployment hosts,
// so the secret can never be sent to the public domain or to any other host.
const TRUSTED_HOST = /^dw-professional-[a-z0-9]+-domwokorachs-projects\.vercel\.app$/;

export function bypassHeaders(baseUrl, secret) {
  if (!baseUrl || !secret) return undefined;
  let url;
  try { url = new URL(baseUrl); } catch { return undefined; }
  if (url.protocol !== 'https:' || !TRUSTED_HOST.test(url.hostname)) return undefined;
  return { 'x-vercel-protection-bypass': secret };
}
