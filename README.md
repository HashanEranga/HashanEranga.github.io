# hashaneranga.github.io

Portfolio of Hashan Eranga, built with Next.js as a static site and hosted on GitHub Pages.

## Run it

```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint
npm run build      # static files in out/
```

## Edit the content

- `src/data/site.ts`: experience, skills, education, certifications, and links
- `src/data/projects.ts`: project pages. Each entry gets its own page and sitemap entry, and needs a drawing in `src/components/ProjectArt.tsx`.
- `src/components/VectorField.tsx`: skills shown in the home page drawing
- `src/data/bench.json`: benchmark logs for the explorer on the RAG project page. Rebuild it with `scripts/build-bench-data.py`.
- `public/images/`: portrait and social preview image
- `CONTACT_EMAIL` repository variable: the email shown in the contact section. It is hidden when the variable is empty.

## Publish

Pull requests are linted and built. Merging to `master` deploys the site.
