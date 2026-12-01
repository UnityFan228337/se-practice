# TSIS #01 — AI Evidence

The original implementation prompt and one independent code-review exchange are recorded below.
The required planning, testing, debugging and refactoring prompts were not separately captured;
they are not reconstructed or invented here. The owner still needs to verify and evaluate the
review findings personally.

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

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Copilot SDK in VS Code; independent code-review agent; model not displayed |
| Date | 2026-12-01 |
| Context given (files, requirements, constraints) | Current `site/` implementation and directly related tests; requirements FR-02, FR-03, FR-08 and NFR-01; review scope included security, accessibility, maintainability and responsive behavior. |

### Prompt

```text
Perform an independent, read-only review of the current TSIS-01 site implementation against the documented functional/nonfunctional requirements and maintainability, security, accessibility, and responsive behavior. Review only C:\Users\yar\Desktop\se\se-practice\tsis-01\site\ and its directly related tests. Report each concrete finding with severity, file path/line, requirement or criterion, reproduction/evidence, and a suggested fix; if none, state none. Do not edit files. Stop after the review.
```

### Response

```text
## Issue: Rapid locale switches can render stale translations
**File:** C:\Users\yar\Desktop\se\se-practice\tsis-01\site\app.js:44
**Severity:** Medium
**Requirement or criterion:** FR-02; FR-03; US-02 — switching languages must reliably update the page and preserve the selected URL state.
**Problem:** Each locale request calls `fetch()` independently, but no request sequence or cancellation is used. If the visitor rapidly switches `kk` → `ru` → `en`, an older request may finish after a newer one and overwrite the document with stale translations while the URL remains on the newest locale.
**Evidence:** `selectLocale()` and `loadLocale()` have no check that a response still corresponds to the latest requested locale. The 14-test suite also contains no out-of-order locale-fetch scenario.
**Suggested fix:** Abort superseded requests with `AbortController`, or maintain a monotonically increasing request ID and apply only the most recently requested locale.

## Issue: Automated responsive test cannot detect horizontal overflow
**File:** C:\Users\yar\Desktop\se\se-practice\tsis-01\tests\test_site.py:88
**Severity:** Medium
**Requirement or criterion:** FR-08; NFR-01; AC-04 — no horizontal overflow from 320 px through 1440 px.
**Problem:** `test_layout_has_mobile_breakpoint()` only checks for two CSS strings. It does not load the page at a 320 px viewport or measure `scrollWidth` against `innerWidth`, so the test suite can pass while a new element or translation introduces horizontal overflow.
**Evidence:** The test passes after merely finding `@media (max-width: 720px)` and `min-width: 320px` in the CSS. It performs no browser layout measurement; the implementation’s own report separately records that a valid 320 px browser result was unavailable.
**Suggested fix:** Add a real browser/layout test that sets the viewport to 320 px and asserts `document.documentElement.scrollWidth <= window.innerWidth`, preferably while exercising every locale.
```

### My evaluation (assistant; student confirmation required)

The locale race was reproduced locally with deliberately reversed fetch delays; after adding a
request-generation guard, the last selected locale remained active and the section hash was kept.
The responsive-test concern was valid: the live narrow-width capture showed overflow. I removed the
fixed body minimum width from the local source and retained the hosted failure as evidence. Browser
viewport scaling prevented a reliable exact 320 CSS-pixel run; a device-width retest is still needed.
The owner must independently confirm these findings and the final design decisions.

## Missing exchanges

No separate, exact planning, testing, debugging or refactoring prompt/response records were supplied.
Those phases still need genuine records before this file can satisfy the six-exchange requirement.
