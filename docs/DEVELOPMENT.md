# Developing the portfolio

How to run, configure and deploy the site. For an overview, see the [README](../README.md).

## Run it locally

Requires Node.js 22. The `engines` field pins Node 22 for Vercel.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

All integrations are optional. The site builds without credentials.

- `NEXT_PUBLIC_SITE_URL`: canonical production URL, for example `https://aldo.example`
- `GITHUB_TOKEN`: server-only token for higher GitHub API limits
- `RESEND_API_KEY`: required for contact form delivery
- `RESEND_FROM_EMAIL`: required Resend-verified sender identity, for example `Aldo Portfolio <contact@yourdomain.com>`
- `UPSTASH_REDIS_REST_URL`: enables persistent contact rate limiting and visit counts
- `UPSTASH_REDIS_REST_TOKEN`: companion Upstash REST credential

Never expose the GitHub, Resend, or Upstash credentials through `NEXT_PUBLIC_` variables.

### Enable the contact form

1. Create a Resend account and API key.
2. Add a domain in the Resend dashboard and complete its DNS verification.
3. In Vercel, open Project Settings, then Environment Variables.
4. Add `RESEND_API_KEY` and set `RESEND_FROM_EMAIL` to an address on the verified domain.
5. Enable the variables for Production, Preview, and Development as needed, then redeploy.

Messages go to the email address in `lib/site.ts`, and replies are addressed to the visitor who submitted the form. If delivery is unavailable, the form displays the direct email address instead of reporting a false success.

For initial testing only, Resend's `onboarding@resend.dev` sender can deliver to the email address associated with the Resend account. A verified domain is required before using the form as a production contact channel.

## CV download

To offer a CV download, add `Aldo-Lim-Saputra-CV.pdf` to the repository root. The production prebuild step copies it to `public/Aldo-Lim-Saputra-CV.pdf`. If no real PDF exists, the download control is hidden.

## Writeups

Add `.mdx` files to `content/writeups/`. Required frontmatter:

```yaml
title: Challenge title
slug: challenge-title
event: Event name
year: 2026
category: Reverse Engineering
team: Optional team
placement: Optional placement
published: 2026-08-27
summary: Concise public summary.
tags:
  - reverse-engineering
difficulty: Optional difficulty
disclosure: public
```

The filename must match the slug. Any missing, malformed, or non-public disclosure field fails the build instead of publishing uncertain material.

## Checks

```bash
npm run audit:content
npm run lint
npm run build
npm run test:install
npm test
```

## Deploy to Vercel

1. Import the repository in Vercel with the Next.js framework preset.
2. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain.
3. Add any optional server-side integration credentials in Project Settings, Environment Variables.
4. Deploy. Vercel runs `npm run build`, including the CV sync check.
5. After assigning a custom domain, update `NEXT_PUBLIC_SITE_URL` and redeploy so canonical, Open Graph, robots, and sitemap URLs match.

No external credential is required for the core pages. Without Resend, the form explains that delivery is unavailable and points to direct email. Without Upstash, the numerical visitor count is omitted. Without GitHub access, local project content remains visible and live statistics are omitted.
