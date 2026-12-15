# Project card screenshots

Drop real UI prints here when you have them. Naming convention:

| File | Project |
| --- | --- |
| `keynest.png` (or `.webp` / `.jpg`) | Keynest |
| `monokit-web.png` | Monokit Web |
| `tokenforge.png` | TokenForge (dashboard / extension UI) |
| `specwright.png` | Specwright (only if a real UI exists) |
| `monokit-api.png` | Prefer abstract — API has no product UI |

Then set that project in `app/data/projects.ts`:

```ts
visualKind: "screenshot",
imageSrc: "/projects/keynest.png",
```

Leave `visualKind` as `abstract-*` until the file is in this folder so cards never show a broken image.
