This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


https://ssoins-6804ff71a827ca40.portal.eu-west-1.app.aws

## Website validation

Use Node 24 and Yarn Classic. Run `yarn build && yarn test` so the page tests
inspect a fresh static export. Run `yarn lint` and `yarn tsc --noEmit` as well.
The build needs Google Fonts access. For just the calculator and CloudFront
checks, run `node --test --test-isolation=none tests/logic.test.mjs`.

## Search and engagement

The 3–30 December 2026 Search Console web export reported 361 impressions,
8 clicks and 2.22% CTR across the property. The www homepage received 7 of
the 8 clicks. Compare successive 28-day windows and filter by hostname to
separate the marketing site from app.liftit.fit.

After deployment, verify the apex redirect with a campaign URL and inspect
the homepage and each calculator in Search Console. Submit
[the sitemap](https://www.liftit.fit/sitemap.xml) and check the selected canonicals.

The SST viewer request function handles the redirect and counts website
events on www. The site sends only an action and page label. It omits
credentials, referrer, query strings and form values. Do Not Track and Global
Privacy Control suppress these requests. Check the [CloudFront function logs](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/edge-functions-logs.html)
in us-east-1 for the deployed request function. Run this CloudWatch Logs
Insights query with the same date range used in Search Console.

```
fields @message
| parse @message /liftit (?<action>[a-z_]+)\/(?<page>[a-z-]+)/
| filter ispresent(action)
| stats count(*) as events by page, action
| sort events desc
```

Compare `open_app_clicked` and `calculator_completed` with `page_view` for
each page. These are approximate event counts across all traffic. Repeated
actions count separately, automated requests can inflate totals and delivery
is best effort. App opens, installs and sign-ups cannot be verified from
website clicks alone. Local static hosting does not execute CloudFront code.

## Exercise guides and local playback

The static site includes `/progressive-overload-tracker`, `/install`,
`/exercises` and one page per entry in `app/exercises/guides.json`.
Guide IDs match the app catalogue and studio. Keep the text and stable IDs
in this repository. Never copy binaries into public or the static export.

To preview approved media with the two repositories checked out side by side,
run the following in a separate terminal from the homepage repository.

```sh
python3 -B ../liftit-app/scripts/exercise_media.py --preview
```

Keep the process running and set `NEXT_PUBLIC_EXERCISE_MANIFEST` in
`.env.development.local` to `http://127.0.0.1:4174/` followed by the
printed manifest key. Restart `yarn dev` and open
[the exercise library](http://localhost:3000/exercises). The local host is
allowed only in development on this computer. The site still serves the
text guides without a manifest.

Production SST builds default to the [shared manifest](https://cdn.liftit.fit/exercises/current.json).
Publish approved pairs from the app using the AWS repository's `media/README.md`
runbook. The live map has a 60-second cache lifetime. New pages and foreground
refreshes after five minutes pick up changes without a rebuild. Posters and
clips use content-specific URLs and a one-year lifetime. Keep them outside Git
and the static export.

To pin a build, set `NEXT_PUBLIC_EXERCISE_MANIFEST` to the complete HTTPS
snapshot URL under `https://cdn.liftit.fit/exercises/releases/`. An explicit
empty string disables media. Check guide playback, thumbnails and video range
responses after enabling it. The website counts visits to individual guides
under one generic label and does not send exercise names to the event endpoint.
