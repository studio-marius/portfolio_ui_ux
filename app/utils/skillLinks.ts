/*
 * Everything derived from a skill row's link: where it goes and which project it points to.
 * An unknown project slug throws, so a typo fails the build instead of shipping a broken link.
 */
import type { Project } from '@/types/project';
import type { SkillRowLink } from '@/types/skills';
import { getProjectBySlug, getProjectHref } from '@/utils/projectSelectors';

export type SkillLinkTarget = {
  href: string;
  isExternal: boolean;
};

export function getLinkedProject(slug: string): Project {
  const project = getProjectBySlug(slug);
  if (!project) throw new Error(`Skill row links to an unknown project: "${slug}"`);
  return project;
}

export function getSkillLinkTarget(link: SkillRowLink): SkillLinkTarget {
  if (link.kind === 'external') return { href: link.href, isExternal: true };

  const href = getProjectHref(getLinkedProject(link.slug));
  if (!href) throw new Error(`Skill row links to a project without a page: "${link.slug}"`);
  return { href, isExternal: false };
}

/** Domain shown in link previews, e.g. "https://www.htlkrems.ac.at" -> "htlkrems.ac.at". */
export function getDisplayHost(href: string): string {
  return new URL(href).hostname.replace(/^www\./, '');
}
