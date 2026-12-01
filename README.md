# João Oliveira

Personal site and independent studio presence for João Oliveira, a Portugal-based software engineer. The site introduces the practice, shows real project work, and collects project inquiries.

## Stack

- Next.js 16 (App Router) and React 19
- TypeScript (strict)
- Tailwind CSS 4
- Motion for the mobile menu
- MDX for case studies
- Zod and Resend for the contact form
- Playwright and axe-core for end-to-end checks

pnpm is the package manager.

## Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm typecheck
pnpm test:e2e
```

`pnpm test:e2e` builds nothing by itself. Run `pnpm build` first. Playwright then starts the production server on port 3210, so it does not collide with another app on port 3000.

## Environment

Copy `.env.example` to `.env.local`. Variable names:

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Absolute site origin, no trailing slash. Used for canonical URLs, Open Graph, the sitemap and robots. |
| `RESEND_API_KEY` | Server-only Resend key. |
| `RESEND_FROM_EMAIL` | Verified sender, for example `João Oliveira <hello@your-domain>`. |
| `CONTACT_TO_EMAIL` | Inbox that receives inquiries. |

The contact form stays inactive until all three Resend variables are set. It will not tell a visitor the message was sent unless Resend returns a message id. The API key is only read on the server.

On Vercel, set `NEXT_PUBLIC_SITE_URL` to the production origin. If it is missing, production can fall back to `VERCEL_PROJECT_PRODUCTION_URL`. Local builds use `http://localhost:3000`. No placeholder production domain is hardcoded.

## Deploying to Vercel

1. Push the repository.
2. Import the project in Vercel. Framework preset: Next.js. Install command: `pnpm install`.
3. Add the environment variables above.
4. Deploy.
5. In Resend, verify the domain used in `RESEND_FROM_EMAIL`.
6. Send a real inquiry and confirm it arrives before sharing the site.

## Projects

Featured work is driven by `src/content/projects/index.ts`. Each entry has typed metadata and an MDX file in the same folder. The homepage lists whatever is marked `featured`. Adding a project means:

1. Add the images under `public/images/<slug>/`.
2. Add the metadata object.
3. Add `<slug>.mdx`.
4. Register its loader in the `content` map.

The homepage layout does not need to change. Do not add a case study until the work is real.

## Language

The document language is English (`lang="en"`). Copy lives in `src/lib`, `src/content` and the section components, so a Portuguese version can be added later as a locale segment. hreflang is not emitted, because no translation exists yet.

## Assets still to replace

These are explicit placeholders:

- Experience titles and dates. Company names are listed. Roles and dates are withheld until they are confirmed. The “View full experience” disclosure says so.
- Social sharing image. `src/app/opengraph-image.tsx` is a typographic card. A designed share image can replace it.
- Titan Leça challenge. The case study marks the original brief as a placeholder. Do not invent metrics, testimonials or business results.
- Optional: a designed stone photograph for the hero, if the CSS plinth should be replaced with a real surface.

Titan Leça screenshots in `public/images/titan-leca/` were captured from the published site at `https://titan-leca.vercel.app/`. The studio, coast and individual photographs are the images used on that site.

## Contact protection

The form is validated on the server with Zod. A hidden honeypot and a minimum time on the page reject trivial automated posts. Messages are emailed and not stored in a database.
