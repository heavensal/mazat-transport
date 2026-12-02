import { pages } from '../site/pages';
import { publicationReady, siteUrl } from '../site/company';
export function GET() {
  const paths = publicationReady
    ? [
        '/',
        ...pages
          .filter((page) => !['legal', 'privacy', 'terms'].includes(page.id))
          .map((page) => `/${page.slug}/`),
      ]
    : [];
  const escape = (s) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${escape(new URL(p, siteUrl).href)}</loc></url>`).join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
