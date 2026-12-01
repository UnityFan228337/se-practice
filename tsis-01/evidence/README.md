# Evidence files

The `local-preview-*.png` files are screenshots captured from the local development server at
`http://127.0.0.1:8767` on 2026-12-01.

The `launch-desktop.png` and `lang-*.png` files were captured from the owner-supplied
`https://tsis.free.nf/?lang=ru` URL in the integrated browser on 2026-12-01. Fresh browser
requests loaded the page and the tested CSS, JavaScript and locale JSON resources with HTTP 200.
PowerShell and web-fetch returned an InfinityFree DNS error page for the same host, so
cross-client reachability remains unresolved.

No `launch-mobile.png` is included. Browser viewport emulation returned inconsistent page widths
for narrow-size requests, so the earlier mobile capture was excluded rather than presented as valid
mobile evidence. Capture it from a browser or device that confirms its actual CSS viewport.
