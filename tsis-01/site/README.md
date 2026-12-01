# UnityFan228337 portfolio

A privacy-first, one-page static portfolio in Kazakh, Russian and English. The owner has not supplied biographical or project details, so the page makes no such claims and links only to the public GitHub profile.

## Run locally

From this directory, run:

```powershell
python -m http.server 8000
```

Open <http://localhost:8000>. A local HTTP server is required because the language files are loaded with `fetch`.

## Deploy

Copy the contents of this directory to the hosting provider's web root. The site has no build step, backend, dependencies or credentials. The owner supplied `https://tsis.free.nf/`, which the integrated browser loaded on 2026-12-01; direct HTTP clients returned an InfinityFree DNS error page. The current hosting version has a narrow-width overflow. The local fix has not yet been uploaded, so recheck the deployed HTTPS URL and all three locales after uploading.

## Structure and conventions

- `index.html` contains semantic structure and default English text.
- `styles.css` contains layout, responsive rules and visible focus styles.
- `app.js` handles locale loading and keeps the current URL fragment when changing languages.
- `locales/` contains the separate locale dictionaries.
- Keep personal claims out unless the owner verifies and approves them.
- Use UTF-8 and keep locale keys consistent across all three JSON files.

No external template, framework, font, icon, image or library is reused. Original project code and copy are provided without third-party assets.
