# Deploy to Vercel

Ship or re-ship production for this portfolio.

## Lead

The live site is [https://jordynicholas-github-io.vercel.app](https://jordynicholas-github-io.vercel.app). Prefer Git-connected deploys from `main`.

## Steps

1. Ensure you are logged in: `npx vercel whoami`
2. From the repo root, deploy production: `npx vercel --prod`
3. Confirm `NEXT_PUBLIC_SITE_URL` is set for Production to the public URL
4. Smoke `/en` and `/pt`: locale switch, theme, CV download, Contact links

Vercel Authentication (SSO) must stay **off** for production so the portfolio is public.

## Related

- [QA matrix](qa-matrix.md)
- [SEO metadata](../reference/seo.md)
