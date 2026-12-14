# CV downloads

Static AmplifyIT Base PDFs served from `public/cv/`.

## Files

| Locale | Path |
| --- | --- |
| English | `/cv/jordy-nicholas-en.pdf` |
| Portuguese | `/cv/jordy-nicholas-pt.pdf` |

Paths are declared in `app/data/site.ts`. The app bar `CvDownloadButton` picks the file from the active next-intl locale (`en` → EN PDF, `pt` → PT PDF).

## Refreshing PDFs

Replace the files under `public/cv/` with updated AmplifyIT Base exports; keep the same filenames.

## Related

- [Project structure](project-structure.md)
- [Stack](stack.md)
