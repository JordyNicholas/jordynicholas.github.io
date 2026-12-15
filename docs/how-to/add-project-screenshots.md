# How to add project screenshots

Wire real UI prints into the Marcos-style project cards without inventing chrome for API-only work.

## Steps

1. Export a clean print (PNG or WebP preferred). Crop to the product UI — no desktop wallpaper noise if you can avoid it.
2. Save under `public/projects/` using the slug name, e.g. `public/projects/keynest.png`.
3. In `app/data/projects.ts`, set that project to:

```ts
visualKind: "screenshot",
imageSrc: "/projects/keynest.png", // or projectScreenshotPath("keynest")
```

4. Leave other projects on `abstract-*` until you have a real UI. Cards fall back to abstract art if a shot fails to load.
5. `npm run build` and check `/en` gallery + `/en/projects/<slug>`.

## Naming

See `public/projects/README.md` for the slug → file table.
