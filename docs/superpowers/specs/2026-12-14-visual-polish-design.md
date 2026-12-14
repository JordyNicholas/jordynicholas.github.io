# Visual polish v1.1 — landing craft (MUI elevate)

## Goal

Close the craft gap vs [marcosc.dev](https://marcosc.dev) and [nadhir.dev](https://nadhir.dev) while staying on MUI: intentional app bar, decisive hero, showcase-quality projects, shared section rhythm. No new routes.

## Scope (locked)

**In**
- App bar hierarchy and atmosphere
- Hero first-viewport composition and atmosphere
- Projects presentation on the landing
- Shared section spacing / heading / surface language (About → Contact)
- Theme token tweaks (surfaces, outlines, spacing) — primary stays `#1E90FF` / `#3D8FD9`

**Out**
- Project detail routes
- Floating pill nav (Marcos-style)
- 3D / avatar / purple glow
- Contact form backend
- Invented copy (except short Projects section supporting line, EN+PT)

## Approach

Elevate within MUI (restyle composition + tokens), not replace the design system.

## App bar

- Sticky, translucent (blur + hairline border), full width
- Left: brand name → `#hero`
- Desktop primary nav: About · Projects · Contact only
- Experience / Education / Skills / Personal: “More” menu (desktop) and mobile drawer
- Right: locale · CV (high emphasis) · theme
- Skip link unchanged

## Hero

- Near-full first viewport (`min-height` ≈ `100svh` minus bar)
- Full-bleed atmosphere: deep surface + soft primary radial (blue family only)
- Name dominant (Sora); title secondary; headline ~32–36em measure
- Quieter stack chips; CTA hierarchy: View projects → Download CV → Contact
- Motion stagger kept; avoid blank first paint (visible under reduced-motion / slow paint)

## Projects + rhythm

- Section title + one short supporting line (new EN/PT keys)
- Grid 1→2 cols; Monokit family heading + two cards
- Cards: surface tint, soft hover elevation; name + status pill; Description → Bullets → Stack → GitHub
- Shared section `py` / `h2` / prose max-width; Experience/Education surfaces match projects
- Skills: more subgroup breathing room; Contact stays action row

## Success criteria

- First viewport could not be mistaken for a generic MUI demo after removing nav labels alone still leaves brand+hero strong
- App bar no longer lists every section as equal weight
- Projects scan like a showcase, not a form dump
- EN/PT, a11y focus, reduced-motion, and CV/contact links still work
- User visual check on live/preview URL

## Related

- Prior content freeze / board remain source of truth for facts
- [Sections](../../reference/sections.md) · [Theming](../../reference/theming.md)
