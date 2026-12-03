export const dynamic = 'force-dynamic';

/** Redirects to the publicly shared résumé document. RESUME_PUBLIC_URL is set in environment variables. */
export function GET() {
  const url = process.env.RESUME_PUBLIC_URL?.trim();
  if (!url) return new Response('Résumé link not configured.', { status: 503, headers: { 'Cache-Control': 'no-store' } });
  return Response.redirect(url, 302);
}
