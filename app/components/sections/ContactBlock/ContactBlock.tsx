import { ABOUT } from '@/content/about';
import { SITE_OWNER } from '@/content/site';

/** Contact prompt with email, phone and location at the end of the About section. */
export function ContactBlock() {
  return (
    <div
      id="contact"
      className="flex scroll-mt-9.25 flex-col gap-2.5 border-t border-border-mid pt-6"
    >
      <p className="m-0 text-lead font-medium">{ABOUT.contactPrompt}</p>
      <div className="flex flex-wrap gap-x-7 gap-y-1.5 font-mono text-caption text-subtle">
        <a href={`mailto:${SITE_OWNER.email}`} className="text-ink underline">
          {SITE_OWNER.email}
        </a>
        <span>{SITE_OWNER.phone}</span>
        <span>{SITE_OWNER.location}</span>
      </div>
    </div>
  );
}
