import { MonoCaption } from '@/components/ui/MonoCaption';

export type TableHeaderProps = {
  title: string;
  /** Derived count label, e.g. "5 areas". */
  countLabel: string;
};

/** Tinted header row above a skill table. */
export function TableHeader({ title, countLabel }: TableHeaderProps) {
  return (
    <div className="-mx-3 mb-1 flex items-baseline gap-3 rounded-md bg-surface-alt px-3 py-2.5 inset-shadow-rule">
      <h3 className="m-0 font-heading text-lead font-semibold tracking-snug">{title}</h3>
      <MonoCaption>{countLabel}</MonoCaption>
    </div>
  );
}
