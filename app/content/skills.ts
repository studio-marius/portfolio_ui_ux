import type { SkillGroup } from '@/types/skills';

// TODO(content): all rows are sample content from the sketch.
export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'toolkit',
    title: 'Toolkit',
    unit: { singular: 'area', plural: 'areas' },
    layout: 'topic',
    rows: [
      {
        lead: 'Research',
        main: 'Interviews, usability tests, journey mapping, analytics reviews',
        trailing: '8 years',
        preview: { title: 'Verification flow', source: 'VELLAP', mediaKind: 'app' },
      },
      {
        lead: 'Interaction',
        main: 'User flows, wireframes, prototypes, design systems',
        trailing: '8 years',
        preview: { title: 'Flow map', source: 'Tandem', mediaKind: 'mobile' },
      },
      {
        lead: 'Visual',
        main: 'Typography, layout, iconography, motion',
        trailing: '10 years',
        preview: { title: 'Type system', source: 'Halo', mediaKind: 'app' },
      },
      {
        lead: 'Tools',
        main: 'Figma, Framer, Webflow, Rive, After Effects',
        trailing: 'Daily',
        preview: { title: 'Webflow', source: 'Northwind Studio', mediaKind: 'web' },
      },
      {
        lead: 'Code',
        main: 'HTML, CSS, basic React. Enough to prototype and to talk to engineers',
        trailing: 'Weekly',
        preview: { title: 'Shop build', source: 'VELLAP', mediaKind: 'app' },
      },
    ],
  },
  {
    id: 'education',
    title: 'Education',
    unit: { singular: 'degree', plural: 'degrees' },
    layout: 'timeline',
    rows: [
      {
        lead: '2019 to 2021',
        main: 'MA Design and Computation',
        trailing: 'Nordhaven School of Design',
        preview: { title: 'Thesis project', source: '2021', mediaKind: 'web' },
      },
      {
        lead: '2015 to 2018',
        main: 'BA Interaction Design',
        trailing: 'Nordhaven School of Design',
        preview: { title: 'Graduation show', source: '2018', mediaKind: 'mobile' },
      },
    ],
  },
  {
    id: 'courses',
    title: 'Courses',
    unit: { singular: 'course', plural: 'courses' },
    layout: 'timeline',
    rows: [
      {
        lead: '2026',
        main: 'Motion for interfaces',
        trailing: '6 weeks | Certificate',
        preview: { title: 'Certificate', source: 'Motion', mediaKind: 'web' },
      },
      {
        lead: '2025',
        main: 'Accessibility in practice, WCAG 2.2',
        trailing: '4 weeks | Certificate',
        preview: { title: 'Certificate', source: 'Accessibility', mediaKind: 'app' },
      },
      {
        lead: '2024',
        main: 'Design systems at scale',
        trailing: '8 weeks',
        preview: { title: 'Course project', source: 'Design systems', mediaKind: 'app' },
      },
      {
        lead: '2023',
        main: 'UX research methods',
        trailing: '6 weeks | Certificate',
        preview: { title: 'Certificate', source: 'UX research', mediaKind: 'mobile' },
      },
    ],
  },
];
