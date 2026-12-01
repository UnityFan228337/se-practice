# TSIS #01 — AI Evidence

Only one actual implementation prompt was recorded in this work session. The required planning,
testing, debugging, refactoring and independent-review exchanges were not separately captured;
they are not reconstructed or invented here.

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Copilot SDK in VS Code; model not displayed |
| Date | 2026-12-01 |
| Context given (files, requirements, constraints) | TSIS-01 handout; static HTML/CSS/JavaScript/JSON; only owner-supplied public GitHub username; no invented personal claims, external assets or dependencies. |

### Prompt

```text
Create a complete, small static personal-portfolio landing page for the public GitHub account UnityFan228337. Use semantic HTML, responsive CSS, vanilla JavaScript and separate kk, ru and en JSON files. Include accessible same-page navigation, a language switch that preserves the current section, translated page title/metadata, a privacy note, and one GitHub contact link. Do not invent biography, education, projects, achievements, photos, email, phone, address or any other personal facts. Use no framework, tracking, credentials, form or external assets. Include run/deploy guidance and repository-specific agent instructions.
```

### Response

```text
The first usable response was the static site source and its run/contribution documentation, committed unchanged as 22ac834. The exact generated files are available in that commit: site/index.html, site/styles.css, site/app.js, site/locales/kk.json, site/locales/ru.json, site/locales/en.json, site/README.md and site/AGENTS.md.

[... 437 lines of code omitted: the files site/index.html, site/styles.css, site/app.js, site/locales/kk.json, site/locales/ru.json, site/locales/en.json, site/README.md and site/AGENTS.md as committed in 22ac834]
```

### My evaluation

No student evaluation was supplied. The author must independently verify every translation and the
public GitHub destination, review the implementation, and record any corrections after testing.

## Missing exchanges

No exact separate planning, testing, debugging, refactoring or independent-review prompt/response
was supplied. These phases still need genuine, complete records before this file can satisfy the
six-exchange requirement.
