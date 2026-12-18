# shafayet-portfolio

Portfolio for **Shafayet Muntasir**. Next.js App Router, TypeScript, Tailwind v4, Motion, MDX case studies. Production: **[https://shafam.dev](https://shafam.dev)** on Vercel (also [shafayet-portfolio.vercel.app](https://shafayet-portfolio.vercel.app)). Static preview: [shafam.pages.dev](https://shafam.pages.dev).

Warm oxide / copper visual system — Syne + Outfit, instrument-line background, dark-first.

A **separate** internship coaching site (sweintern.dev style) lives in [`coaching/`](coaching/) and should deploy as its own Vercel project + domain. See [`coaching/README.md`](coaching/README.md).

```bash
npm install
npm run dev          # portfolio → http://localhost:3000
npm run coaching:dev # coaching → http://localhost:3001
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Portfolio dev server |
| `npm run coaching:dev` | Coaching site dev server (port 3001) |
| `npm run build` | Portfolio production build |
| `npm run coaching:build` | Coaching production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |

## Edit content

| What | Where |
| --- | --- |
| Name, bio, socials, hero struct | [`src/lib/site.ts`](src/lib/site.ts) |
| Experience, education, skills | [`src/lib/resume.ts`](src/lib/resume.ts) |
| About interests | [`src/lib/about.ts`](src/lib/about.ts) |
| Projects | [`content/projects/*.mdx`](content/projects/) |
| Personal blog + email list | [`content/blog/*.mdx`](content/blog/) · `/blog` · `/api/newsletter` |
| Resume PDF | [`public/resume/shafayet-muntasir-resume.pdf`](public/resume/shafayet-muntasir-resume.pdf) — every Resume link points here via `site.resumePath`. Replace this file when you update the PDF you submit. |

Copy [`content/projects/_TEMPLATE.mdx`](content/projects/_TEMPLATE.mdx) to add a project. `featured: true` puts it on the home page. Cover images (optional) go in `public/images/projects/<slug>/`.

Copy [`content/blog/_TEMPLATE.mdx`](content/blog/_TEMPLATE.mdx) to add a post about **anything**. Categories are freeform (filters appear automatically). Email-list signup lives on `/blog` and stays in demo mode until `BUTTONDOWN_API_KEY` is set (see [`.env.example`](.env.example)).

Internal evidence / asset checklist (not published on the site): [`EVIDENCE_CHECKLIST.md`](EVIDENCE_CHECKLIST.md).

## Deploy

### Vercel (production — `shafam.dev`)

Full Next.js app with contact API, blog newsletter API, and image optimization.

1. Push to `main` on GitHub (auto-deploys via the linked Vercel project).
2. Env vars (see [`.env.example`](.env.example)): set `NEXT_PUBLIC_SITE_URL=https://shafam.dev` and `CONTACT_TO_EMAIL=shafam@umich.edu` in Vercel → Project → Settings → Environment Variables.
3. Contact form delivers with zero API keys via FormSubmit (browser handoff after `/api/contact` validates). After the first live submission, click the **Activate Form** link emailed to `CONTACT_TO_EMAIL` once. Optional overrides: `RESEND_API_KEY` or `FORMSPREE_ENDPOINT`.

DNS for `shafam.dev` is on Cloudflare (nameservers at Porkbun). Apex and `www` point at Vercel (DNS-only / grey cloud).

### Cloudflare Pages (static preview)

```bash
npm run deploy:pages
```

→ **https://shafam.pages.dev**

Static export only — API routes (`/api/contact`, `/api/newsletter`) are not available on Pages.
