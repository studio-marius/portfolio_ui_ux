import type { MetaDescriptor } from 'react-router';
import { SHOULD_INDEX, SITE_OWNER, SITE_URL } from '@/content/site';

/** Absolute URL for an internal path, e.g. "/projects/vellap/". */
export function toAbsoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

type PageMetaOptions = {
  title: string;
  description: string;
  /** Internal path of the page. Omit for pages without a canonical URL, like the 404 page. */
  path?: string;
  type?: 'website' | 'article';
};

/** Title, description, canonical URL, Open Graph and robots tags for one route. */
export function buildPageMeta({
  title,
  description,
  path,
  type = 'website',
}: PageMetaOptions): MetaDescriptor[] {
  const isIndexable = SHOULD_INDEX && path !== undefined;
  const urlTags: MetaDescriptor[] =
    path === undefined
      ? []
      : [
          { tagName: 'link', rel: 'canonical', href: toAbsoluteUrl(path) },
          { property: 'og:url', content: toAbsoluteUrl(path) },
        ];

  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: type },
    { property: 'og:site_name', content: SITE_OWNER.name },
    ...urlTags,
    ...(isIndexable ? [] : [{ name: 'robots', content: 'noindex, nofollow' }]),
  ];
}
