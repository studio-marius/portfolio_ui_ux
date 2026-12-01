import { NotFoundContent } from '@/components/sections/NotFoundContent';
import { UI } from '@/content/ui';
import { buildPageMeta } from '@/utils/seo';
import type { Route } from './+types/not-found';

export const meta: Route.MetaFunction = () =>
  buildPageMeta({
    title: UI.meta.notFoundTitle,
    description: UI.meta.notFoundDescription,
  });

/** Catch-all route. Prerendered at /404 and written to 404.html for GitHub Pages. */
export default function NotFoundRoute() {
  return <NotFoundContent />;
}
