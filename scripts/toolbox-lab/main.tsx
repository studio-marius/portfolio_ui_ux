// Must stay the first import: it patches timing APIs before Motion loads.
import './manual-clock';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Toolbox, type Tool } from '@/components/ui/ToolBox/Toolbox';
import '@/styles/global.css';

/** Generic placeholder glyphs (not brand logos), so some cards carry an icon. */
const ICON_COLORS = ['#1a73e8', '#f24e1e', '#0acf83', '#a259ff', '#ff7262', '#222222'];

function placeholderIcon(index: number) {
  const color = ICON_COLORS[index % ICON_COLORS.length];
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      {index % 3 === 0 && <circle cx="12" cy="12" r="10" fill={color} />}
      {index % 3 === 1 && <rect x="2" y="2" width="20" height="20" rx="5" fill={color} />}
      {index % 3 === 2 && <path d="M12 2 22 21H2Z" fill={color} />}
    </svg>
  );
}

function makeTools(names: string[]): Tool[] {
  return names.map((name, index) => ({
    name,
    // Every third tool has no icon, every fourth is a link.
    icon: index % 3 === 2 ? undefined : placeholderIcon(index),
    href: index % 4 === 1 ? `https://example.com/${name.toLowerCase()}` : undefined,
  }));
}

const TOOL_SETS: Record<string, Tool[]> = {
  current: [{ name: 'Webflow' }, { name: 'Git', href: 'https://github.com/studio-marius' }],
  '11': makeTools([
    'Figma',
    'Illustrator',
    'Photoshop',
    'TypeScript',
    'React',
    'WordPress',
    'Webflow',
    'Git',
    'Blender',
    'Notion',
    'InDesign',
  ]),
  '14': makeTools([
    'Figma',
    'Illustrator',
    'Photoshop',
    'TypeScript',
    'React',
    'WordPress',
    'Webflow',
    'Git',
    'Blender',
    'Notion',
    'InDesign',
    'After Effects',
    'Tailwind CSS',
    'Framer',
  ]),
  long: makeTools(['Illustrator', 'TypeScript', 'WordPress', 'After Effects', 'Premiere Pro', 'Lightroom']),
};

const params = new URLSearchParams(window.location.search);
const tools = TOOL_SETS[params.get('set') ?? '11'] ?? TOOL_SETS['11'] ?? [];
const isDefaultOpen = params.get('defaultOpen') === '1';

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <main
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: '24px 16px',
          background: '#ffffff',
        }}
      >
        <div data-testid="stage" style={{ width: '100%', maxWidth: 720, padding: '120px 0 24px' }}>
          <Toolbox title="Toolkit" owner="Marius Lassl" tools={tools} defaultOpen={isDefaultOpen} />
        </div>
        <button type="button" data-testid="after">
          After
        </button>
      </main>
    </StrictMode>,
  );
}
