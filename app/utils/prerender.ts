/*
 * The list of pages written to static HTML at build time.
 * Imported by react-router.config.ts, which loads it outside of Vite's alias
 * resolution, so imports here are relative.
 */
import { PROJECTS } from '../content/projects';
import {
  getProjectPath,
  HOME_PATH,
  LLMS_PATH,
  NOT_FOUND_PRERENDER_PATH,
  ROBOTS_PATH,
  SITEMAP_PATH,
} from './paths';

/** Paths of every page that is indexable, in the trailing-slash form. */
export function getPagePaths(): string[] {
  const projectPaths = PROJECTS.filter((project) => project.caseStudy !== undefined).map(
    (project) => getProjectPath(project.slug),
  );
  return [HOME_PATH, ...projectPaths];
}

/**
 * Paths for the prerender config. React Router appends the trailing slash itself,
 * so the page paths are passed without it.
 */
export function getPrerenderPaths(): string[] {
  const pagePaths = getPagePaths().map((path) =>
    path === HOME_PATH ? path : path.replace(/\/$/, ''),
  );
  return [...pagePaths, NOT_FOUND_PRERENDER_PATH, SITEMAP_PATH, ROBOTS_PATH, LLMS_PATH];
}
