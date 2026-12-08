import { AboutSection } from '@/components/sections/AboutSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { UI } from '@/content/ui';
import { HOME_PATH } from '@/utils/paths';
import { buildPageMeta, buildPersonSchema } from '@/utils/seo';
import type { Route } from './+types/home';

export const meta: Route.MetaFunction = () => [
  ...buildPageMeta({
    title: UI.meta.homeTitle,
    description: UI.meta.homeDescription,
    path: HOME_PATH,
  }),
  buildPersonSchema(),
];

export default function HomeRoute() {
  return (
    <div className="mx-auto my-18 flex w-full max-w-content flex-col gap-section-compact desktop:gap-section">
      <h1 className="sr-only">{UI.home.pageHeading}</h1>
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
    </div>
  );
}
