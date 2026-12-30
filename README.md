# CuriousChemists website

- Edit names, roles, numbers, experiments and page text in `build.mjs` (the lists are at the top).
- Team photos go in `src/assets/team` as square `.webp` files. Then add `photo: 'filename'` next to the person.
- Experiment pictures go in `src/assets/experiments`. Then add `photo: 'file.jpg'` to that experiment in `build.mjs`. Until then the spot stays blank.
- Colors and layout are in `src/assets/style.css`.
- Run `node build.mjs` to rebuild. The finished site is written to `docs/`.
- Run `node serve.mjs` and open http://localhost:4173 to preview.
- If the web address changes, update `SITE_URL` at the top of `build.mjs` and rebuild. Search engines rely on it.
- The site is hidden from search engines while `HIDE_FROM_SEARCH` in `build.mjs` is `true`. Set it to `false` and rebuild for the final version.
