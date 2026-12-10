# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | GitHub Copilot SDK in VS Code / model not displayed |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | TSIS README, the existing report template, target audience HR, one-page constraint |

### Prompt

```text
Create requirements for a one-page personal portfolio for HR. Fill at least 8 functional requirements,
at least 6 measurable non-functional requirements covering responsiveness, usability,
accessibility, privacy, security, performance, and maintainability, plus stories and acceptance
criteria.
```

### Response

```text
I proposed a requirements baseline with a one-page portfolio scope, a HR audience, functional
requirements for animations, profile links, mobile layout, skills, projects, contact, resume
download, and filtering, and measurable quality requirements across all required qualities.
```

### My evaluation

The answer established the stable FR and NFR structure. I kept the relevant IDs and corrected later
requirements where an FR was incorrectly used as an NFR.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | GitHub Copilot SDK in VS Code / model not displayed |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | Requirements, static one-page architecture, three-language support |

### Prompt

```text
Create a responsive one-page personal portfolio for Yaroslav as a static HTML, CSS, and JavaScript
website with an About section, skills, GitHub projects, experience, resume download, profile links,
contact validation, animations, and Kazakh, Russian, and English languages. Do not invent facts.
```

### Response

```text
I created a static implementation with semantic section markup, shared language objects, responsive
CSS, project filtering, project dialogs, mobile navigation, a resume PDF, and local form validation.
The first usable result was committed as 7d46249.
```

### My evaluation

The implementation directly covered the one-page requirements and avoided framework dependencies.
I later corrected project names, intern experience, and technology details to match the provided GitHub
and skill information.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | GitHub Copilot SDK in VS Code / model not displayed |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | `site/index.html`, `site/styles.css`, `site/script.js`, report section 7 |

### Prompt

```text
Run static checks for navigation, language switching, responsive layout, links, forms,
accessibility markers, error fallback, browser metadata, and the PDF artifact, then record the
observed PASS or FAIL results in report.md.
```

### Response

```text
The static smoke check produced 13 PASS and 0 FAIL across navigation, language switching,
responsive layout, links, forms, accessibility, browser compatibility, error handling, and
deployed-site artifact inspection. It did not replace public deployment verification.
```

### My evaluation

The test output was useful for source-level validation. I kept the deployed-site category honest:
T-05 and T-13 verify local artifacts, not the public InfinityFree hosted environment.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | GitHub Copilot SDK in VS Code / model not displayed |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | Timeline CSS, project card markup, Practice repository description |

### Prompt

```text
The timeline dots are not aligned with the vertical progress line, and the Practice repository
description does not mention SQL.
```

### Response

```text
I moved each timeline dot onto the line using a left offset of negative seven pixels and
rewrote the English, Russian, and Kazakh Practice descriptions to include both Python and SQL.
I also updated the project-card technology list so that SQL is visible directly below the card,
and added the same terminology to the JavaScript project-details data.
```

### My evaluation

The fix addressed both reported defects. I verified the updated timeline CSS and searched
the English, Russian, and Kazakh translations for the correct Practice and SQL text.
The source is consistent now, and no old unsupported project description remains.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | GitHub Copilot SDK in VS Code / model not displayed |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | Black-green palette, existing CSS variables, mobile layout |

### Prompt

```text
Change the palette to black and dark green, retain a clear red and blue accent, and keep
readability and accessibility.
```

### Response

```text
I added black-green surface variables and green accent variables, plus red and blue details for
validation and secondary project cards. I also used yellow for keyboard focus and project markers.
```

### My evaluation

The refactor preserved the layout while improving visual contrast. I later corrected the
primary-button foreground after the code review reported a weak contrast ratio.
The final palette remains predominantly dark green and black with restrained accents.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | GitHub Copilot SDK code-review agent |
| Date | 2026-12-08 |
| Context given (files, requirements, constraints) | `site/index.html`, `site/styles.css`, `site/script.js`, requirements, FR/NFR, accessibility |

### Prompt

```text
Review the portfolio against requirements, security, accessibility, and maintainability. Report
high-confidence issues with exact file and line references, severity, and fixes.
```

### Response

```text
The review found missing project preview controls, a contact form that did not deliver messages,
insufficient primary-button contrast, and project filters without an aria-pressed state.
It also identified a false success message for form validation and provided exact source locations
for every finding. The recommendations were ranked by severity and limited to high-confidence defects.
```

### My evaluation

I verified each finding in the source and corrected preview buttons, primary contrast, and filter
state. I rejected an invented server backend because no recipient or server configuration was
provided, and made the local form limitation explicit. The final review fixes are committed in
the current TSIS branch and can be demonstrated from the source files.
