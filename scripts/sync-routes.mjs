// Regenerates vercel.json so every salon folder gets its own subdomain.
// Usage: node scripts/sync-routes.mjs
//
// A folder "yemmie/" with an index.html is served at:
//   yemmie.<your-domain>            (custom domain, e.g. yemmie.fulldiary.co)
//   yemmie-<anything>.vercel.app    (extra .vercel.app domain added to the project)
//   <project>.vercel.app/yemmie     (always works, no domain setup)
import { readdirSync, existsSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['home', 'scripts', 'node_modules', '.git', '.vercel']);

const salons = readdirSync(root, { withFileTypes: true })
  .filter(d => d.isDirectory() && !SKIP.has(d.name) && !d.name.startsWith('.'))
  .map(d => d.name)
  .filter(name => existsSync(join(root, name, 'index.html')))
  // longest first so "rose" never catches "rose-lane"
  .sort((a, b) => b.length - a.length || a.localeCompare(b));

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const config = {
  $schema: 'https://openapi.vercel.sh/vercel.json',
  cleanUrls: true,
  rewrites: [
    ...salons.map(slug => ({
      source: '/',
      has: [{ type: 'host', value: `^${esc(slug)}[.-].*$` }],
      destination: `/${slug}/index.html`,
    })),
    { source: '/', destination: '/home/index.html' },
  ],
  headers: [
    { source: '/(.*)', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
  ],
};

writeFileSync(join(root, 'vercel.json'), JSON.stringify(config, null, 2) + '\n');
console.log(`vercel.json updated with ${salons.length} salon(s): ${salons.join(', ')}`);
