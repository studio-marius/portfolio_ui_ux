import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { UI } from '@/content/ui';
import { HOME_PATH } from '@/utils/paths';

/**
 * Page content for unknown paths. Used by the catch-all route and for unknown
 * project slugs, so both render the same HTML as the prerendered 404.html.
 */
export function NotFoundContent() {
  return (
    <div className="mx-auto flex w-full max-w-content flex-col items-start gap-6">
      <SectionHeading as="h1">{UI.notFound.heading}</SectionHeading>
      <p className="m-0 max-w-110 text-lead text-muted">{UI.notFound.text}</p>
      <Button variant="line" to={HOME_PATH}>
        {UI.notFound.backHome}
      </Button>
    </div>
  );
}
