# Evidence files

The `local-preview-*.png` files are screenshots captured from the local development server at
`http://127.0.0.1:8767` on 2026-12-01.

The `launch-*.png` and `lang-*.png` files were captured from the owner-supplied
`https://tsis.free.nf/?lang=ru` URL in the integrated browser on 2026-12-01. Fresh browser
requests rendered the page and its CSS, JavaScript and locale resources. PowerShell and web-fetch
returned an InfinityFree DNS error page for the same host, so cross-client reachability remains
unresolved.

`launch-mobile.png` is a genuine narrow-width capture of the deployed version. It records a layout
failure: at the closest measurable CSS width (321 px), the page had horizontal overflow. The
corresponding local source fix has not yet been uploaded to hosting; do not treat this screenshot as
evidence that the deployed layout now passes.

`local-320-kk.png`, `local-320-ru.png` and `local-320-en.png` were captured on 2026-12-02 from the local server
at an exact 320 px viewport (Chromium via Playwright, `tests/browser_check.py`). They show the fixed local source,
not the deployed site. Several earlier files (`launch-desktop`, `lang-en`, `local-preview-*`) are byte-identical;
retake the `launch-*` and `lang-*` screenshots from the public HTTPS URL with the address bar visible after the
fixed `site/` has been uploaded.
