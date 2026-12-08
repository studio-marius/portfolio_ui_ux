/*
 * Internal paths, always in the trailing-slash form GitHub Pages serves
 * (projects/vellap/index.html is served at /projects/vellap/).
 * Paths are relative to the router basename. React Router adds the basename.
 *
 * This file is also used by react-router.config.ts, so it must not import anything.
 */

export const HOME_PATH = '/';

/** App path that is prerendered and then turned into 404.html. */
export const NOT_FOUND_PRERENDER_PATH = '/404';

export const SITEMAP_PATH = '/sitemap.xml';
export const ROBOTS_PATH = '/robots.txt';
export const LLMS_PATH = '/llms.txt';

export type HomeSectionId = 'projects' | 'skills' | 'work' | 'education' | 'courses' | 'contact';

export function getProjectPath(slug: string): string {
  return `/projects/${slug}/`;
}

export function getHomeSectionPath(sectionId: HomeSectionId): string {
  return `${HOME_PATH}#${sectionId}`;
}
