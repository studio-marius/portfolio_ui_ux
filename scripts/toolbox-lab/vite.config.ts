/*
 * Stand-alone test page for the Toolbox component, kept out of the app's routes and build.
 * Serve with `npm run toolbox:lab`, capture frames with `npm run toolbox:frames`.
 */
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const LAB_DIRECTORY = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: LAB_DIRECTORY,
  plugins: [tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(LAB_DIRECTORY, '../../app') },
  },
  oxc: { jsx: { runtime: 'automatic' } },
  server: { port: 5199, strictPort: true },
});
