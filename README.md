# Nevena Pančić — portfolio

Personal site: biology, ecology, environmental research and software engineering.
Next.js 14 (App Router, static export), plain CSS, no UI dependencies.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

## Where things live

| What | Where |
| --- | --- |
| **All text, facts, dates and data** | `app/content.ts` — edit here, not in components |
| Page composition (section order) | `app/page.tsx` |
| Sections | `app/components/*.tsx` |
| Figures (diagrams, heatmap, chart, gallery) | `app/components/figures/` |
| Design tokens and all styles | `app/globals.css` (tokens at the top) |
| Fonts and metadata | `app/layout.tsx` |
| Optimised images | `public/media/` (`field/` = thesis fieldwork photos, `life/` = personal) |
| CV | `public/Nevena_Pancic_CV.pdf`: public copy of the application CV, references and application header removed (path set in `site.cv` in `content.ts`) |

### Content conventions

- Wrap scientific names in asterisks to italicise them: `*Pelophylax esculentus*`.
- Every fact should be traceable to a record (diploma supplement, transcript, thesis, research paper).
  Grades: MSc average 7.6/10 (VU Diploma Supplement), BSc average 9.36/10 (Belgrade transcript).
- Chart data (`diatomTable`, `farmChange`) is transcribed from the 2019 diatom data table and
  thesis Table 1. Chart colours were validated for colour-vision deficiency; keep the tokens
  `--d-past`, `--d-present`, `--d-ecology`, `--d-software`, `--d-teaching` unless re-validated.

### Adding a photo

Convert to WebP at a sensible size, e.g.
`magick input.jpg -auto-orient -strip -resize 1200x1200\> -quality 78 public/media/field/name.webp`,
then add it to `fieldPhotos` (or similar) in `content.ts` with its real width/height, alt text and caption.
