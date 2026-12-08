/*
 * Site owner and deployment settings.
 * This file is also imported by vite.config.ts and react-router.config.ts,
 * so it must not import anything except types.
 */
import type { SiteOwner } from '@/types/site';

/**
 * Public address of the site, without a trailing slash.
 * The router basename, Vite base, canonical URLs, Open Graph URLs and the
 * sitemap are all derived from it.
 * public/CNAME must name the same host, so GitHub Pages serves the site there.
 */
export const SITE_URL = 'https://www.marius-lassl.com';

/** Whether search engines may index the site. Set to false for a preview deployment. */
export const SHOULD_INDEX = true;

/** Image shown when a page is shared (LinkedIn, WhatsApp …). Lives in public/. */
export const SHARE_IMAGE = { path: '/og-image.jpg', width: 1200, height: 630 };

const sitePathname = new URL(SITE_URL).pathname;

/** Path the site is served from, with a trailing slash ("/" on a custom domain). */
export const BASE_PATH = sitePathname.endsWith('/') ? sitePathname : `${sitePathname}/`;

/** Year in the copyright line. A constant, so the build and the browser render the same text. */
export const COPYRIGHT_YEAR = 2026;

const OWNER_NAME = 'Marius Lassl';
const OWNER_NAME_PARTS = OWNER_NAME.split(' ');

export const SITE_OWNER: SiteOwner = {
  name: OWNER_NAME,
  firstName: OWNER_NAME_PARTS[0] ?? OWNER_NAME,
  initials: OWNER_NAME_PARTS.map((part) => part.charAt(0))
    .join('')
    .toUpperCase(),
  jobTitle: 'UI/UX-Designer',
  email: 'kontakt@marius-lassl.com',
  phone: '+43 664 5859370',
  location: 'Austria',
  countryCode: 'AT',
  profileUrls: ['https://github.com/studio-marius'],
};
