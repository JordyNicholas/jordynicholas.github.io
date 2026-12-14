# SEO metadata

Locale-aware document and Open Graph tags for the portfolio landing.

## Lead

`generateMetadata` in `app/[locale]/layout.tsx` reads locked `Meta` strings from `messages/` and emits title, description, OG fields, and `hreflang` alternates.

## Behavior

| Field | Source |
| --- | --- |
| `title` / `description` | `Meta.title`, `Meta.description` |
| Open Graph | `Meta.ogTitle`, `Meta.ogDescription`, `Meta.siteName` |
| `alternates.languages` | `/en`, `/pt`, `x-default` → `/en` |
| Absolute URLs | `metadataBase` from `NEXT_PUBLIC_SITE_URL` (production: `https://jordynicholas-github-io.vercel.app`; local fallback `https://jordynicholas.github.io`) |

Portrait OG images are optional for v1; text brand metadata is enough until a photo is supplied.

## Related

- [i18n](i18n.md)
- [Sections](sections.md)
