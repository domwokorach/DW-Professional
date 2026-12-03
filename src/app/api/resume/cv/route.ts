export const dynamic = 'force-dynamic';

/** Redirects to the résumé document download. RESUME_DOWNLOAD_URL is set in environment variables. */
export function GET() {
  const url = process.env.RESUME_DOWNLOAD_URL?.trim();
  if (!url) return new Response('CV download link not configured.', { status: 503, headers: { 'Cache-Control': 'no-store' } });
  return Response.redirect(url, 302);
}
