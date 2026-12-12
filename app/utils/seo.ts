import type { MetaDescriptor } from 'react-router';
import { SHARE_IMAGE, SHOULD_INDEX, SITE_OWNER, SITE_URL } from '@/content/site';
import { ABOUT } from '@/content/about';
import { UI } from '@/content/ui';
import { toPlainText } from '@/utils/format';
import { HOME_PATH } from '@/utils/paths';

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

/** Title, description, canonical URL, Open Graph (with the share image) and robots tags for one route. */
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
    { property: 'og:image', content: toAbsoluteUrl(SHARE_IMAGE.path) },
    { property: 'og:image:width', content: String(SHARE_IMAGE.width) },
    { property: 'og:image:height', content: String(SHARE_IMAGE.height) },
    { property: 'og:image:alt', content: UI.meta.shareImageAlt },
    { name: 'twitter:card', content: 'summary_large_image' },
    ...urlTags,
    ...(isIndexable ? [] : [{ name: 'robots', content: 'noindex, nofollow' }]),
  ];
}

/**
 * Structured data about the site owner (schema.org Person), for the home page. Lets search
 * engines show the name, job and profiles together.
 */
export function buildPersonSchema(): MetaDescriptor {
  return {
    'script:ld+json': {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: SITE_OWNER.name,
      jobTitle: SITE_OWNER.jobTitle,
      description: toPlainText(ABOUT.intro),
      url: toAbsoluteUrl(HOME_PATH),
      image: new URL(ABOUT.portrait.src, SITE_URL).href,
      email: `mailto:${SITE_OWNER.email}`,
      telephone: SITE_OWNER.phone,
      address: { '@type': 'PostalAddress', addressCountry: SITE_OWNER.countryCode },
      sameAs: SITE_OWNER.profileUrls,
    },
  };
}
