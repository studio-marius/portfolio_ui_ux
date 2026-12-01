import type { NavSectionId } from '@/types/navigation';

/** Marker colour of each top-level area, shared by the tree and the rail. */
export const SECTION_MARKER_CLASSES: Record<NavSectionId, string> = {
  projects: 'bg-marker-projects',
  skills: 'bg-marker-skills',
  contact: 'bg-marker-contact',
};
