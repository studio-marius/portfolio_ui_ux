import type { Config } from '@react-router/dev/config';
import { existsSync } from 'node:fs';
import { readdir, rename, rm } from 'node:fs/promises';
import path from 'node:path';
import { BASE_PATH } from './app/content/site';
import { LLMS_PATH, NOT_FOUND_PRERENDER_PATH, ROBOTS_PATH, SITEMAP_PATH } from './app/utils/paths';
import { getPrerenderPaths } from './app/utils/prerender';

/**
 * Turns the client build into the folder GitHub Pages serves as-is:
 * - Prerendered files are written under the basename folder (build/client/<base>/...),
 *   while Vite writes assets to build/client/assets. Pages serves build/client at the
 *   base path, so the prerendered files move up one level.
 * - The prerendered /404 page becomes 404.html, which Pages returns for unknown paths.
 * - The SPA fallback is not needed, because every route is prerendered.
 * - Resource routes (sitemap.xml, robots.txt, llms.txt) also get .data files nobody requests.
 */
async function finalizeStaticBuild(clientDirectory: string): Promise<void> {
  const nestedDirectory = path.join(clientDirectory, ...BASE_PATH.split('/').filter(Boolean));
  if (nestedDirectory !== clientDirectory && existsSync(nestedDirectory)) {
    for (const entry of await readdir(nestedDirectory)) {
      const target = path.join(clientDirectory, entry);
      await rm(target, { recursive: true, force: true });
      await rename(path.join(nestedDirectory, entry), target);
    }
    await rm(path.join(clientDirectory, BASE_PATH.split('/').filter(Boolean)[0] ?? ''), {
      recursive: true,
      force: true,
    });
  }

  const notFoundDirectory = path.join(clientDirectory, NOT_FOUND_PRERENDER_PATH);
  await rename(path.join(notFoundDirectory, 'index.html'), path.join(clientDirectory, '404.html'));
  await rm(notFoundDirectory, { recursive: true, force: true });
  await rm(path.join(clientDirectory, '__spa-fallback.html'), { force: true });
  for (const resourcePath of [SITEMAP_PATH, ROBOTS_PATH, LLMS_PATH]) {
    await rm(path.join(clientDirectory, `${resourcePath}.data`), { force: true });
  }
}

export default {
  ssr: false,
  basename: BASE_PATH,
  prerender: () => getPrerenderPaths(),
  async buildEnd({ reactRouterConfig }) {
    await finalizeStaticBuild(path.join(reactRouterConfig.buildDirectory, 'client'));
  },
} satisfies Config;
