# shafam.dev

Minimal personal site for **Shafayet Muntasir** — visual language matched to [sweintern.dev](https://sweintern.dev/), with copy for Summer 2027 internship search.

Production: **[https://shafam.dev](https://shafam.dev)** on Vercel.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |

## Edit content

| What | Where |
| --- | --- |
| Name, bio, socials, meta | [`src/lib/site.ts`](src/lib/site.ts) |
| Landing copy | [`src/app/page.tsx`](src/app/page.tsx) |
| Resume PDF | [`public/resume/shafayet-muntasir-resume.pdf`](public/resume/shafayet-muntasir-resume.pdf) |

## Deploy

Push to `main` on GitHub (auto-deploys via the linked Vercel project).

Env (optional): `NEXT_PUBLIC_SITE_URL=https://shafam.dev`
