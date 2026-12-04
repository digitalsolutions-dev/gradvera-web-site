// Widens the Vercel redirect matchers emitted for astro.config `redirects`:
// Astro strips trailing slashes from redirect keys and @astrojs/vercel compiles
// `^/sl/book-a-demo$`, which misses the indexed trailing-slash URL. Rewrites
// each such route to `^/sl/book-a-demo/?$`. Fails loudly if nothing matched so
// a silent regression cannot ship. Also moves the `/_astro/*` immutable
// cache-header route ahead of `{ handle: 'filesystem' }` (see below) — this
// file owns asset caching too; do not delete it when the redirects go away.
import { readFileSync, writeFileSync } from 'node:fs';

const cfgPath = new URL('../.vercel/output/config.json', import.meta.url);
const cfg = JSON.parse(readFileSync(cfgPath, 'utf8'));
let patched = 0;
for (const route of cfg.routes ?? []) {
  const loc = route.headers && route.headers.Location;
  if (route.status === 308 && typeof loc === 'string' && loc.startsWith('/') &&
      typeof route.src === 'string' && route.src.endsWith('$') && !route.src.endsWith('/?$')) {
    route.src = route.src.slice(0, -1) + '/?$';
    patched++;
  }
}
if (patched === 0) throw new Error('patch-vercel-redirects: no redirect routes found — did astro.config redirects change?');

// @astrojs/vercel emits the `/_astro/*` immutable cache-header route AFTER
// `{ handle: 'filesystem' }`, and a filesystem hit ends routing, so hashed
// assets ship with max-age=0. Move the cache route just ahead of the handle.
const routes = cfg.routes ?? [];
const cacheIdx = routes.findIndex((r) => r.src === '^/_astro/(.*)$' && r.headers?.['cache-control']);
const fsIdx = routes.findIndex((r) => r.handle === 'filesystem');
if (cacheIdx === -1 || fsIdx === -1) throw new Error('patch-vercel-redirects: /_astro cache route or filesystem handle missing — did @astrojs/vercel output change?');
if (cacheIdx > fsIdx) routes.splice(fsIdx, 0, routes.splice(cacheIdx, 1)[0]);
console.log(`patch-vercel-redirects: /_astro cache route ${cacheIdx > fsIdx ? 'moved' : 'already'} ahead of the filesystem handle`);

writeFileSync(cfgPath, JSON.stringify(cfg));
console.log(`patch-vercel-redirects: widened ${patched} route(s)`);
