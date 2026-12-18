# Cold Apply

Separate internship coaching site from the portfolio ([shafam.dev](https://shafam.dev)).

Intended production domain: **coldapply.dev** (or another `.dev` you choose).

```bash
cd coaching
npm install
npm run dev
```

## Edit content

| What | Where |
| --- | --- |
| Copy, rate, Cal.com link, socials | [`src/lib/content.ts`](src/lib/content.ts) |

Set `calLink` (e.g. `"your-user/15min"`) to enable the Cal.com booking dialog. Until then, CTAs open a mailto to `shafam@umich.edu`.

## Deploy

Create a **separate** Vercel project with:

- Root Directory: `coaching`
- Framework: Next.js

Attach the coaching domain to that project only. Leave the portfolio project on `shafam.dev`.
