/**
 * Keeps the build in step with public/_redirects: a redirected URL must not be in the sitemap,
 * and pages that are still served must link to the final address, not through the redirect.
 *
 * The redirected pages themselves still build (verify-build checks them) but are never served,
 * so they are left as they are.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const REDIRECTS = new Map(
  fs.readFileSync(new URL('../public/_redirects', import.meta.url), 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => line.split(/\s+/).slice(0, 2)),
);

const pathOf = (url) => new URL(url).pathname.replace(/\/$/, '') || '/';
export const isRedirected = (url) => REDIRECTS.has(pathOf(url));

/** Astro integration: rewrite quoted links to redirected paths in every page still served. */
export function finalLinks(site) {
  return {
    name: 'final-links',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const link = /(["'])((?:https?:\/\/[^"'\s/]+)?)(\/[^"'\s?#]*)(?=["'?#])/g;
        let links = 0;
        for (const file of fs.readdirSync(dist, { recursive: true })) {
          if (!file.endsWith('.html')) continue;
          const page = `/${file.split(path.sep).join('/').replace(/\.html$/, '')}`;
          if (REDIRECTS.has(page)) continue;
          const full = path.join(dist, file);
          const html = fs.readFileSync(full, 'utf8');
          const out = html.replace(link, (match, quote, origin, target) => {
            if ((origin && origin !== site) || !REDIRECTS.has(target)) return match;
            links++;
            return quote + REDIRECTS.get(target);
          });
          if (out !== html) fs.writeFileSync(full, out);
        }
        logger.info(`${links} links pointed at their redirect target`);
      },
    },
  };
}
