import { Eyebrow } from '@/components/ui/Eyebrow';
import { UI } from '@/content/ui';

export type ProblemSolutionProps = {
  problem: string;
  solution: string;
};

/** The problem and the solution side by side. */
export function ProblemSolution({ problem, solution }: ProblemSolutionProps) {
  const blocks = [
    { label: UI.project.problem, text: problem },
    { label: UI.project.solution, text: solution },
  ];

  return (
    <section className="flex flex-wrap gap-x-12 gap-y-6">
      {blocks.map((block) => (
        <div key={block.label} className="flex shrink grow basis-85 flex-col gap-2.5">
          <Eyebrow as="h2">{block.label}</Eyebrow>
          <p className="m-0 text-body-lg">{block.text}</p>
        </div>
      ))}
    </section>
  );
}
