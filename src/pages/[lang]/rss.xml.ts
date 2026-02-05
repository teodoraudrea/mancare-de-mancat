import { recipes } from '../../content/recipes';
import { SUPPORTED_LOCALES } from '../../lib/i18n';

export const prerender = true;

// Generate a static RSS feed per language: /ro/rss.xml and /en/rss.xml
export async function getStaticPaths() {
  return SUPPORTED_LOCALES.map((lang) => ({ params: { lang } }));
}

export async function GET({ params }) {
  const lang = params.lang as 'ro' | 'en';
  const site = Astro.site ?? new URL('https://example.com');
  const baseUrl = new URL(`/${lang}/`, site).toString();
  const feedUrl = new URL(`/${lang}/rss.xml`, site).toString();

  const items = recipes.map((r) => {
    const title = r.titles[lang];
    const description = r.description[lang];
    const link = new URL(`/${lang}/recipes/${r.slug}`, site).toString();
    return { title, description, link };
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<rss version="2.0">\n` +
    `  <channel>\n` +
    `    <title>Mancare de mancat</title>\n` +
    `    <link>${baseUrl}</link>\n` +
    `    <description>Recipe feed (${lang})</description>\n` +
    `    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" xmlns:atom="http://www.w3.org/2005/Atom" />\n` +
    items
      .map(
        (item) =>
          `    <item>\n` +
          `      <title><![CDATA[${item.title}]]></title>\n` +
          `      <link>${item.link}</link>\n` +
          `      <guid>${item.link}</guid>\n` +
          `      <description><![CDATA[${item.description}]]></description>\n` +
          `    </item>`
      )
      .join('\n') +
    `\n  </channel>\n` +
    `</rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' }
  });
}
