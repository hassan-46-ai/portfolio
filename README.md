# Mohamed Hassan portfolio
Needs Node 20+.

    npm install
    cp .env.example .env.local
    npm run dev
    npm run typecheck && npm run lint && npm run build

## Your content
- CV: `public/documents/Mohamed-Hassan-CV.pdf` (rebuild afterwards).
- Screenshots: put in `public/images/`, then add `screenshots: ["/images/x.png"]` in `lib/data.ts`.
- Project facts (status, features, technologies, architecture, repo): `lib/data.ts`.
- Profile photo: replace the placeholder block in `app/page.tsx`.
- Featured repositories: `featured` in `components/GitHubRepos.tsx`.

## Email
Create a Resend API key and verify a sending domain. Set `CONTACT_FROM_EMAIL` to an address on it.

## Deploy
Push to GitHub, import the repository in Vercel, add the variables from `.env.example` under
Project Settings → Environment Variables (set `NEXT_PUBLIC_SITE_URL` to the live URL), and redeploy.
