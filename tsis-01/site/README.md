# Personal Portfolio

## Scope

A static one-page portfolio for Yaroslav. It includes About, Skills, Projects, Experience, Contacts,
language switching, project filtering, a project dialog, and a resume download.

## Run

Open `index.html` directly or serve the directory:

```text
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy

Upload the contents of this directory to the public web root of an HTTPS static host. Do not upload
the repository-level tests or report.

## Conventions

- Keep the three language dictionaries in `script.js`.
- Preserve semantic HTML and keyboard-operable controls.
- Keep project content separate from presentation where practical.
- Do not add secrets or personal identifiers.

## Acceptance criteria

- US-01/FR-05: project cards display titles, descriptions, technologies, and actions.
- US-02/FR-08: project filters show only matching cards.
- US-03: education and experience appear in a timeline.
- US-04: project details open in a dialog.
- US-05: Kazakh, Russian, and English switch in place.
- US-06/FR-03: the layout remains usable at mobile widths.
