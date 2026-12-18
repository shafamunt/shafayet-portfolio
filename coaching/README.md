# Internship coaching site

Separate site from the portfolio ([shafam.dev](https://shafam.dev)). Visual language matched to [sweintern.dev](https://sweintern.dev/).

Intended production domain: **sweinterns.dev** (or another `.dev` you choose).

```bash
cd coaching
npm install
npm run dev -- --port 3001
```

## Edit content

| What | Where |
| --- | --- |
| Copy, rate, Cal.com link, socials | [`src/lib/content.ts`](src/lib/content.ts) |

Set `calLink` (e.g. `"your-user/15min"`) to enable the Cal.com booking dialog. Until then, the CTA opens a mailto to `shafam@umich.edu`.

## Deploy

Create a **separate** Vercel project with:

- Root Directory: `coaching`
- Framework: Next.js

Attach the coaching domain to that project only. Leave the portfolio project on `shafam.dev`.
