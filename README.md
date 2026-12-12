# Full Diary demos

One personalised Full Diary demo per salon. Each salon is a folder with a single self-contained `index.html`, and each folder is served on its own subdomain from one Vercel project.

| Salon | Folder | Subdomain |
|---|---|---|
| Yemmie Beauty Touch, Peckham | `yemmie/` | `yemmie.<domain>` |
| Hair & Home, Rose Lane, Liverpool | `hair-and-home/` | `hair-and-home.<domain>` |

Every demo also works by path, with no domain setup: `https://<project>.vercel.app/yemmie`.

## Add a new salon

1. Copy the closest existing demo: `cp -r yemmie new-salon-slug`
2. Edit `new-salon-slug/index.html` (name, staff, services, prices, booking system, branding).
3. Run `node scripts/sync-routes.mjs` to regenerate `vercel.json`.
4. Commit and push to `main`. Vercel deploys automatically.
5. In Vercel → Project → Settings → Domains, add `new-salon-slug.<domain>` (not needed if a wildcard `*.<domain>` is set up).

Slugs: lowercase letters, numbers and hyphens only (they become subdomains).

## One-time Vercel setup

1. vercel.com/new → import `Aryadev2005/full-diary-demos`.
2. Framework preset **Other**, no build command, output directory left empty (the repo root is served as-is). Deploy.
3. Domains, pick one:
   - **Wildcard (best for many salons):** add `*.<domain>` to the project. Vercel requires the domain's nameservers to point at Vercel for wildcards.
   - **One by one (works with any DNS provider):** add `yemmie.<domain>`, `hair-and-home.<domain>` etc. and create a CNAME for each to `cname.vercel-dns.com`.
   - **No custom domain:** add free `.vercel.app` names to the project such as `yemmie-fulldiary.vercel.app`. The routing matches anything that starts with `<slug>-` or `<slug>.`.

## How the routing works

`vercel.json` has one rewrite per salon: if the request host starts with `<slug>.` or `<slug>-`, `/` serves the `<slug>/` folder. Anything else gets the neutral landing page in `home/`, which deliberately does not list the other demos. All pages send `X-Robots-Tag: noindex` so demos stay out of Google.

Client names and figures in every demo are sample data.
