import { SHOULD_INDEX } from '@/content/site';
import { SITEMAP_PATH } from '@/utils/paths';
import { toAbsoluteUrl } from '@/utils/seo';

/**
 * Prerendered to robots.txt at build time.
 * While the site is a preview (SHOULD_INDEX is false) it blocks all crawlers.
 */
export function loader() {
  const rules = SHOULD_INDEX ? ['User-agent: *', 'Allow: /'] : ['User-agent: *', 'Disallow: /'];
  const body = [...rules, '', `Sitemap: ${toAbsoluteUrl(SITEMAP_PATH)}`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
