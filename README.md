# Bisht Road Lines website

Static site in `public/`, hosted on Cloudflare Workers.

## 1. Upload to GitHub
Create a new repository. Choose "uploading an existing file" and drag in everything **inside** this folder, so `wrangler.jsonc` is at the top level. Upload `.gitignore` too (hidden on some computers).

## 2. Deploy on Cloudflare
1. Cloudflare dashboard > Workers & Pages > Create > import your GitHub repository.
2. Project name: `bisht-roadlines` (must match `name` in `wrangler.jsonc`).
3. Build command: leave blank. Deploy command: `npx wrangler deploy`.
4. Save and Deploy. Every push to the main branch then redeploys.

Custom domain: open the Worker > Settings > Domains & Routes.

## Run on your computer (optional)
`npm install`, then `npm run dev`.

## Before going live
- Replace every `[PLACEHOLDER]` text in `public/*.html` (images, email, news, testimonials, clients, certifications).
- Tracking uses demo numbers (BRL1001-BRL1003), not real shipments.
- Header, footer and images are repeated in each page, so make shared changes in all of them.
