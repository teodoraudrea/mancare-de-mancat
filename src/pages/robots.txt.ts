export const prerender = true;

export async function GET() {
  const site = Astro.site ?? new URL('https://example.com');
  const sitemapUrl = new URL('/sitemap.xml', site).toString();
  const body = `User-agent: *\nAllow: /\nSitemap: ${sitemapUrl}\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain' }
  });
}
