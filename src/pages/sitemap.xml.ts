import { recipes } from '../content/recipes';
import { SUPPORTED_LOCALES } from '../lib/i18n';

export const prerender = true;

export async function GET() {
  const site = Astro.site ?? new URL('https://example.com');
  const toUrl = (path: string) => new URL(path, site).toString();
  const urls: string[] = [];

  // Root and language home pages
  urls.push(toUrl('/'));
  for (const l of SUPPORTED_LOCALES) {
    urls.push(toUrl(`/${l}/`));
    urls.push(toUrl(`/${l}/rss.xml`));
  }

  // Recipe detail pages for each locale
  for (const l of SUPPORTED_LOCALES) {
    for (const r of recipes) {
      urls.push(toUrl(`/${l}/recipes/${r.slug}`));
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${u}</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>`).join('\n') +
    `\n</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml' }
  });
}
