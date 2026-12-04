# Site contribution instructions

## Scope

Maintain a small, static, privacy-first personal portfolio in Kazakh (`kk`), Russian (`ru`) and English (`en`). Do not invent biographical facts or add personal information without the owner's explicit approval.

## Commands

- Serve locally: `python -m http.server 8000` from `site/`.
- Open `http://localhost:8000` and test `?lang=kk`, `?lang=ru` and `?lang=en`.
- No build, package installation or deployment command is required.

## Conventions

- Keep document structure in `index.html`, presentation in `styles.css`, behavior in `app.js` and translated strings in `locales/*.json`.
- Keep locale dictionary keys identical across all three JSON files.
- Use semantic HTML, accessible names, keyboard-visible focus and responsive CSS.
- Keep language changes on the same page and preserve URL fragments.
- Do not add credentials, analytics, tracking, remote dependencies or unlicensed assets.
- Preserve UTF-8 and do not put the student ID or private contact details in `site/`.

## Acceptance criteria

- All three languages load and update page content, title, metadata and the `lang` attribute.
- Language changes preserve the current section fragment.
- The public GitHub link is the only contact channel.
- The 320 px viewport has no horizontal page overflow.
- Keyboard users can reach and activate every link, with a visible focus indicator.
- Failed locale requests produce a visible error instead of silently appearing successful.
