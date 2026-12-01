import { toAbsoluteUrl } from '@/utils/seo';
import { getPagePaths } from '@/utils/prerender';

/** Prerendered to sitemap.xml at build time. */
export function loader() {
  const urls = getPagePaths()
    .map((path) => `  <url><loc>${toAbsoluteUrl(path)}</loc></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
