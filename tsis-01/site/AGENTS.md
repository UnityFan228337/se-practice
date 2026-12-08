# Agent instructions

## Scope

Maintain only the static portfolio in this directory. Preserve the one-page structure and the
Kazakh, Russian, and English experience.

## Commands

- Run locally: `python -m http.server 8000`
- Check JavaScript syntax: `node --check script.js`
- Run repository smoke tests from `tsis-01/`: `python tests/test_site.py`

## Conventions

- Use semantic HTML and accessible labels.
- Use native CSS and JavaScript unless a small dependency is explicitly justified.
- Store visible translations in the `translations` object in `script.js`.
- Do not invent biography, education, project, award, or employment claims.
- Keep personal identifiers, passwords, tokens, and private configuration out of source.

## Acceptance criteria

- Desktop and mobile navigation work.
- All three languages update text and `html lang`.
- Project filtering and project dialogs work.
- The contact form validates required fields and e-mail format.
- All images have alternative text or are purely decorative.
