import { ABOUT } from '@/content/about';
import { PROJECTS } from '@/content/projects';
import { SITE_OWNER } from '@/content/site';
import { SKILL_GROUPS, TOOLBOX } from '@/content/skills';
import { UI } from '@/content/ui';
import type { RichText } from '@/types/link';
import type { Project } from '@/types/project';
import type { SkillRow } from '@/types/skills';
import { getProjectPath, HOME_PATH } from '@/utils/paths';
import { getProjectMetaLine } from '@/utils/projectSelectors';
import { toAbsoluteUrl } from '@/utils/seo';

function toPlainText(text: RichText): string {
  return typeof text === 'string'
    ? text
    : text.map((part) => (typeof part === 'string' ? part : part.text)).join('');
}

function link(label: string, href: string | undefined): string {
  return href ? `[${label}](${href})` : label;
}

function projectLine(project: Project): string {
  const href = project.caseStudy ? toAbsoluteUrl(getProjectPath(project.slug)) : undefined;
  const status =
    project.status === 'coming-soon' ? `, ${UI.media.comingSoonLabel.toLowerCase()}` : '';
  return `- ${link(project.title, href)} (${getProjectMetaLine(project)}${status}): ${project.summary}`;
}

function skillLine(row: SkillRow): string {
  const href = row.link?.kind === 'external' ? row.link.href : undefined;
  const trailing = row.trailing ? `, ${toPlainText(row.trailing)}` : '';
  const description = row.description ? `: ${row.description}` : '';
  return `- ${link(row.main, href)} (${row.lead}${trailing})${description}`;
}

/**
 * Prerendered to llms.txt at build time (https://llmstxt.org): a plain summary of the site for
 * language models. Everything comes from the content files, so it stays in step with the pages.
 */
export function loader() {
  const { llms } = UI;
  const lines = [
    `# ${SITE_OWNER.name}`,
    '',
    `> ${SITE_OWNER.jobTitle}, ${SITE_OWNER.location}. ${ABOUT.intro}`,
    '',
    `${llms.website}: ${toAbsoluteUrl(HOME_PATH)}`,
    '',
    `## ${UI.projects.heading}`,
    '',
    ...PROJECTS.map(projectLine),
    ...SKILL_GROUPS.flatMap((group) => ['', `## ${group.title}`, '', ...group.rows.map(skillLine)]),
    '',
    `## ${TOOLBOX.title}`,
    '',
    `- ${llms.tools}: ${TOOLBOX.tools.map((tool) => tool.name).join(', ')}`,
    ...TOOLBOX.note.methods.map((method) => `- ${method.name}: ${method.tools.join(', ')}`),
    '',
    `## ${llms.contact}`,
    '',
    `- ${llms.email}: ${SITE_OWNER.email}`,
    `- ${llms.phone}: ${SITE_OWNER.phone}`,
    `- ${llms.location}: ${SITE_OWNER.location}`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
