/** Top-level areas of the site. Each has a colour marker in the sidebar. */
export type NavSectionId = 'projects' | 'skills' | 'contact';

export type SidebarTreeItem = {
  id: string;
  label: string;
  /** Derived count shown after the label. */
  count?: number;
  to: string;
  level: 0 | 1 | 2;
  /** Set on top-level items: decides the icon and marker colour. */
  section?: NavSectionId;
  children: SidebarTreeItem[];
};
