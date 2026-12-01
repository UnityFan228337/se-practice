# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | VS Code with Copilot SDK; the account plan/free-token status has not been confirmed. No paid plan was knowingly used for this work. |
| Assistant (tool) | Copilot SDK in VS Code |
| Exact model (with its version, or `not displayed`) | not displayed |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Static HTML, CSS, vanilla JavaScript and JSON; no framework or external package |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian and English |
| Hosting (InfinityFree, the subdomain) | Not deployed; no InfinityFree URL supplied or verified |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Visitors who open the owner's public GitHub profile from a compact multilingual landing page |
| User goals | Find the supplied public GitHub account; switch language without losing the current page; understand what personal details are intentionally omitted |
| Scope | One static, responsive, three-language portfolio landing page; no biographical claims beyond the supplied GitHub username |
| Constraints | No personal biography or project facts were supplied; no paid services or dependencies; deployment and live-host checks require the owner's account and action |
| Risks | Empty portfolio may be uninformative; stale locale links; inaccessible controls; broken outbound link; fabricated deployment or test evidence |
| Exclusions | Student ID, address, phone, grades, documents, unverified education/achievements, authentication, contact form, analytics and third-party assets |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The landing page shall provide the same core content in Kazakh, Russian and English. |
| FR-02 | Visitors shall be able to switch among all three languages using a visible language control. |
| FR-03 | Changing language shall preserve the current URL fragment/section where possible. |
| FR-04 | The page shall expose the owner's supplied GitHub profile as the sole contact route. |
| FR-05 | Each language shall have translated navigation labels and section headings. |
| FR-06 | Each language shall have translated button/control labels and metadata. |
| FR-07 | The page shall state that personal biography and project claims are omitted until verified. |
| FR-08 | The layout shall adapt to narrow mobile and wide desktop viewports without horizontal page scrolling. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | At widths from 320 px to 1440 px, content and controls shall remain readable and require no horizontal page scrolling. |
| NFR-02 | Usability | A visitor shall be able to reach the GitHub contact link and language selector from the page's primary navigation. |
| NFR-03 | Accessibility | All interactive controls shall have accessible names, visible keyboard focus and semantic landmarks. |
| NFR-04 | Privacy | The released site shall contain no student ID, phone number, home address, grades or personal documents. |
| NFR-05 | Security | The static site shall contain no credentials, form endpoint, tracking script or executable third-party dependency. |
| NFR-06 | Performance, maintainability | The page shall use no runtime framework and keep translated copy separate from layout in three locale data files. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor, I want to read the landing page in Kazakh, Russian or English so that I can understand it in my preferred language. |
| US-02 | As a visitor, I want to switch language without losing my place so that I can compare translations in context. |
| US-03 | As a visitor, I want a direct public GitHub link so that I can view the owner's public work. |
| US-04 | As a mobile visitor, I want the content to fit my screen so that I can read it without horizontal scrolling. |
| US-05 | As a privacy-conscious visitor, I want clear disclosure of omitted personal information so that I do not mistake missing details for verified claims. |
| US-06 | As a keyboard user, I want named, focusable controls so that I can navigate and change language without a pointer. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The page is loaded with a supported locale | The visitor selects kk, ru or en | Page content, title and `lang` attribute match the selected language. |
| AC-02 | US-02 | The visitor is viewing a section with a URL fragment | The visitor selects another language | The language changes and the same fragment remains in the URL. |
| AC-03 | US-03 | The landing page is open | The visitor activates the GitHub contact link | The supplied `UnityFan228337` profile opens at `https://github.com/UnityFan228337`. |
| AC-04 | US-04 | The page is open at a 320 px viewport | The visitor scrolls through every section | No horizontal document overflow occurs and text remains visible. |
| AC-05 | US-05 | The page is open in any supported language | The visitor reads the privacy/portfolio note | The page explicitly says biography/project claims are omitted pending verified details. |
| AC-06 | US-06 | The page is open using a keyboard | The visitor tabs to and activates language controls and links | Each control receives visible focus and can be activated using the keyboard. |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Locale and responsive shell | US-01, US-04 / FR-01, FR-08 | must | 1 | Planned |
| Language persistence, navigation and accessibility | US-02, US-06 / FR-02, FR-03, FR-05, FR-06 | must | 2 | Planned |
| Verified GitHub contact and privacy copy | US-03, US-05 / FR-04, FR-07 | should | 2 | Planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-01 | b9a1212 | None | Established scope, privacy boundaries, 8 functional requirements, 6 quality requirements, 6 stories/criteria and a two-iteration backlog before implementation. |
| CP2 Design | 2026-12-01 | 1b83acc | None | Added the sitemap, desktop/mobile wireframes, editable sequence and component diagrams, and documented the static multilingual architecture and trade-offs. |
| CP3 Prototype | 2026-12-01 | 22ac834 | None | Added the first working static multilingual page, locale data, responsive styling and run/deploy instructions. |
| CP4 Quality | 2026-12-01 | 690ffbe | None | Reviewed and refined locale error handling, added focused automated tests and recorded local browser checks. Hosting, a second-person test and independent AI review remain outstanding. |
| CP5 Launch | 2026-12-01 | 690ffbe (last site commit; no public launch) | Hosting details requested; no URL/account supplied. | Finished local checks and recorded deployment blockers; no host upload, public release or tag was made. |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Intro and privacy copy | yes | yes | yes | Original copy drafted by Copilot for the owner; no personal bio supplied. | No third-party material; owner review is still required. |
| Navigation labels | yes | yes | yes | Original locale strings in `site/locales/*.json`; project author. | Original project content; human translation review pending. |
| Language controls and error messages | yes | yes | yes | Copilot-generated locale strings, stored with the project; project author. | No external translation service or third-party assets; owner review pending. |
| GitHub contact link | yes | yes | yes | Public username `UnityFan228337`, supplied by the owner; profile owner controls destination. | Link only; no profile content copied. |
| Page title and description | yes | yes | yes | Original metadata in locale JSON files; drafted by Copilot. | No third-party material; owner review pending. |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| GitHub username | public | Owner supplied the public handle for a link; it is the only identifying detail on the page. |
| Student ID | omitted | The assignment forbids publishing it on the website; it is not present in `site/`. |
| Home address | omitted | Not needed for a public portfolio and not supplied. |
| Phone number | omitted | Avoids exposing a personal contact channel; not supplied. |
| Personal e-mail | omitted | A public GitHub profile is the chosen contact route; no e-mail was supplied. |
| Grades, certificates and identity documents | omitted | These are private records and are not needed for this page. |
| Education, major and achievements | omitted | No verified details were supplied; no claims are invented. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | A public page could reveal a private identifier or direct contact details. | Published only the owner-supplied public GitHub username; omitted student ID, address, phone, e-mail and documents. |
| Copyright | Unlicensed photos, fonts, icons or copied text could infringe rights. | Used no third-party images, fonts, icons, framework, template or copied profile content. |
| False claims | AI could invent education, projects or awards. | Omitted biography and project claims until the owner supplies verified facts; checked all site copy for unsupported claims. |
| Bias in generated text | Generic generated copy could misrepresent the owner's identity or background. | Kept copy neutral and disclosed that personal details are intentionally absent; owner review is still needed. |
| Account security | A form or credentials could expose an account or collect unnecessary data. | No login, form, credential, analytics or backend is included; GitHub is an external public profile link. |

### 3.4 Contact method

The only contact route is the public GitHub profile `UnityFan228337`. It avoids publishing a phone number, home address or private e-mail address.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Portfolio landing page
├── Home
│   ├── Intro / privacy note
│   ├── GitHub contact
│   └── Language selector (kk / ru / en)
└── Footer
    └── Privacy note
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | [wireframe-desktop.svg](./design/wireframe-desktop.svg) |
| Mobile | [wireframe-mobile.svg](./design/wireframe-mobile.svg) |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | [sequence.mmd](./design/sequence.mmd) |
| Structure | component | [component.mmd](./design/component.mmd) |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Single semantic HTML document; navigation, intro, contact and privacy note; CSS handles presentation and JavaScript renders the locale data. |
| Navigation | Same-page anchor links to the intro and contact sections; one static entry route. |
| Language switching | The language control updates `?lang=kk|ru|en` and preserves the current hash; JavaScript loads matching JSON and updates document `lang` and metadata. |
| Storage | No server or database. Locale copy is static JSON; no personal information or preference is stored. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Keep a single-page static site with locale JSON files | Separate pages or a framework | Smaller attack surface and easy free static hosting, at the cost of a small client-side locale loader. |
| 2 | Omit photographs and unverified profile claims | Use stock imagery and generic biography | Avoids licensing/privacy risks and false claims, but makes the portfolio intentionally sparse until the owner supplies verified content. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | No framework, template, icon set, external font, image or third-party library is used. | n/a |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `22ac834`

The exact initial prompt:

```text
Create a complete, small static personal-portfolio landing page for the public GitHub account UnityFan228337. Use semantic HTML, responsive CSS, vanilla JavaScript and separate kk, ru and en JSON files. Include accessible same-page navigation, a language switch that preserves the current section, translated page title/metadata, a privacy note, and one GitHub contact link. Do not invent biography, education, projects, achievements, photos, email, phone, address or any other personal facts. Use no framework, tracking, credentials, form or external assets. Include run/deploy guidance and repository-specific agent instructions.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | CP4 search and review found an unused `pageUrl` constant in `site/app.js`; it was removed. |
| Placeholder text | Searched the released source for placeholder markers and common sample names; none found. Biography/project sections explicitly disclose that verified details were not supplied. |
| Fabricated claims | No education, achievement or project facts; only the user-supplied public GitHub username is shown. |
| Exposed secrets | Searched `site/` for credentials and the student ID; none found. |
| Unnecessary packages | No package manifest or dependencies exist; verified by inspecting the site tree. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Home | navigation | Басты бет | Главная | Home |
| Contact | navigation | Байланыс | Контакты | Contact |
| Choose language | navigation | Қазақша / Русский / English | Қазақша / Русский / English | Қазақша / Русский / English |
| GitHub profile action | button | GitHub профилін ашу | Открыть профиль GitHub | Open GitHub profile |
| Visit profile | button | Профильге өту | Открыть профиль | Visit profile |
| Unsupported language notice | validation | Бұл тіл қолжетімді емес. Ағылшын нұсқасы көрсетілді. | Этот язык недоступен. Показана английская версия. | That language is unavailable. The English version is shown. |
| Locale load failure | validation | Тілді жүктеу мүмкін болмады. Бетті жаңартып көріңіз. | Не удалось загрузить язык. Попробуйте обновить страницу. | The language file could not be loaded. Please reload the page. |
| Page title | metadata | Жеке портфолио | Личное портфолио | Personal portfolio |
| Page description | metadata | Құпиялылықты ескеретін көптілді портфолио парағы. | Многоязычная страница портфолио с приоритетом конфиденциальности. | A multilingual portfolio landing page designed with privacy in mind. |
| Privacy copy | content | Жеке мәліметтер әдейі шектелген. Құпия ақпарат жарияланбайды. | Публикуемые личные сведения намеренно ограничены. Конфиденциальная информация не размещается. | Personal details are limited by choice. No sensitive information is published. |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Copilot drafted the copy; JSON key parity and local browser rendering were checked. The owner has not yet reviewed the translations, so human review is outstanding. |
| How the switch keeps the visitor on the same page | JavaScript updates the existing document, adds the locale query parameter with `history.pushState`, and preserves the current URL hash. Back/forward navigation reloads the locale state. |
| `lang` attribute per language | `app.js` sets the document `lang` to `kk`, `ru` or `en` after the selected locale loads. |
| UTF-8 and Kazakh letters checked on the deployed site | Source files are UTF-8 and local rendering preserved Kazakh Cyrillic. There is no deployed site, so the required hosted-site check is not done. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-05, FR-06 | T-02, T-12 | PASS |
| AC-02 | FR-02, FR-03 | T-02 | PASS |
| AC-03 | FR-04 | T-04 | PASS |
| AC-04 | FR-08, NFR-01 | T-03 | FAIL |
| AC-05 | FR-07 | T-10 | PASS |
| AC-06 | NFR-03 | T-06, T-07 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Request the home page and verify Home/Contact links point to existing sections. | Both navigation destinations exist. | Both anchors and targets found by `test_navigation_targets_existing_sections`. | PASS | Local Python 3, 2026-12-01 |
| T-02 | language switching | Load kk, switch to ru and en, and check translated title, `lang` and `#contact`. | Locale updates without losing the section. | Browser showed kk/ru/en content; Russian and English titles and `#contact` were retained. | PASS | Integrated browser, 2026-12-01 |
| T-03 | responsive layout | Request a 320 px viewport and compare document width to viewport. | No horizontal overflow at 320 px. | Browser tool clamped the viewport to 400 px; no overflow at its observed 400 px, so 320 px behavior remains unverified. | FAIL | Integrated browser, 2026-12-01 |
| T-04 | links | Inspect the primary contact destination and safe external-link attributes. | Both contact links target the supplied GitHub profile with `noopener noreferrer`. | Two links matched `https://github.com/UnityFan228337`; attributes present. | PASS | Local HTTP + Python unittest, 2026-12-01 |
| T-05 | forms | Check whether any form or form endpoint exists. | No form or endpoint is shipped; there is no unsupported nonfunctional form. | `test_no_form_or_remote_script_is_present` passed; site has no form. | PASS | Local Python 3, 2026-12-01 |
| T-06 | accessibility | Inspect landmarks, skip link and visible keyboard-focus CSS. | Main landmarks and keyboard focus affordance exist. | `header`, `nav`, `main`, `footer`, skip link and `:focus-visible` rule found. | PASS | Local Python 3, 2026-12-01 |
| T-07 | browser compatibility | Load the page and change locale in the integrated browser. | JavaScript renders the locale and metadata without a runtime error. | Kazakh, Russian and English content rendered in the integrated browser; browser version was not exposed. | PASS | Integrated browser, 2026-12-01 |
| T-08 | error handling | Open an unsupported `?lang=xx` URL. | Fall back to English and display an accessible notice. | English rendered, `lang=en`, `#contact` preserved and a visible alert announced the unsupported language. | PASS | Integrated browser, 2026-12-01 |
| T-09 | deployed-site | Attempt to verify the public HTTPS deployment and hosted assets. | Public URL responds over HTTPS and serves the tested page. | No deployment or public URL was supplied; the hosted check could not be performed. | FAIL | Not deployed, 2026-12-01 |
| T-10 | privacy | Search site files for the supplied student ID and private contact data. | No student ID or personal e-mail is present in `site/`. | `test_private_identifiers_are_not_in_site_source` passed; no ID or mailto link found. | PASS | Local Python 3, 2026-12-01 |
| T-11 | metadata | Check UTF-8, document title and page description setup. | Valid UTF-8 declaration, title and translated metadata keys exist. | `test_document_declares_utf8_and_title` and locale metadata checks passed. | PASS | Local Python 3, 2026-12-01 |
| T-12 | translations | Compare required locale keys and required controls across JSON files. | kk, ru and en dictionaries have matching required keys. | `test_locale_dictionaries_have_matching_keys` and translation-content test passed. | PASS | Local Python 3, 2026-12-01 |
| T-13 | responsive layout | Inspect CSS breakpoints and mobile width constraints. | A mobile media rule and 320 px minimum are defined. | `@media (max-width: 720px)` and `min-width: 320px` found; this is source inspection, not a 320 px visual test. | PASS | Local Python 3, 2026-12-01 |
| T-14 | error handling | Intercept the English locale JSON request with HTTP 503. | Show an accessible failure message and log the HTTP error. | Browser showed the translated alert; console recorded HTTP 503 and locale failure. | PASS | Integrated browser, 2026-12-01 |
| T-15 | accessibility | Search HTML for images and confirm no unlabeled image is shipped. | Every image has useful alt text, or no images are used. | No image elements or image assets are used. | PASS | Local Python 3, 2026-12-01 |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Python standard-library unittest | 14 static/HTTP contract tests for structure, locale parity, privacy, accessibility hooks, responsive rules and error-state copy | `Ran 14 tests in 0.561s` / `OK` |
| TSIS checker | 26 assignment structure checks | Final CP4 run: `19 PASS · 7 FAIL · 0 ERROR`; the declaration records this run. |

```text
..............
----------------------------------------------------------------------
Ran 14 tests in 0.561s

OK
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Not conducted | | | |

No other person tested the page in this session; no user findings or corrections are available.

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Not verified | No public deployment or certificate is available. |
| Input validation | Limited | No user form/input exists; locale query values are allow-listed and unsupported values visibly fall back to English. |
| Secret handling | Pass locally | No credentials are used; the checker and source scan found no student ID in `site/`. |
| Authentication (`none`, or the threat model) | none | The page publishes only the public GitHub link; no private data or login is present. |
| Graceful failure | Pass locally | Missing/failed locale requests are logged and surfaced in an accessible alert rather than silently ignored. |
| Backup of source files | Partial | Git commits preserve local checkpoints; no remote push or separate backup was performed. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | The supplied handout and `README.md`; report FR/NFR, stories and acceptance criteria. |
| Repository map | `site/` implementation, `design/` wireframes/diagrams, `tests/` checker and site tests, `report.md`, `submission.yml`, `ai-evidence.md`. |
| Constraints | No biography facts, no credentials, no paid dependencies, and no fabricated deployment, human-test or review evidence. |
| Relevant files | `site/index.html`, `site/app.js`, `site/styles.css`, `site/locales/*.json`, `design/*.mmd`, `tests/test_site.py`, and `tests/check_tsis.py`. |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Not sent. No independent reviewer agent was used, so an exact reviewer prompt and agent findings cannot be reported.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Independent agent review | not performed | No reviewer exchange was provided; I will not invent accepted, corrected or rejected suggestions. | No review evidence. |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | Not deployed; no URL supplied |
| Final commit | 690ffbe (final site source; close-out docs do not change the site) |
| Release tag | Not created; no launch occurred |
| Launch date | Not launched |
| Hosting limitations | InfinityFree account, subdomain, SSL certificate and upload were not provided or configured. |
| Known limitations | No public URL or deployed screenshots; local previews are in `evidence/`. No 320 px browser observation, independent reviewer or second-person user test; translation review and reflection still require the owner's input. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | FAIL | Verified only in the local browser; no deployed URL exists. |
| Every navigation path | FAIL | Local anchors work; hosted navigation is unverified. |
| Every asset (images, fonts, styles) | FAIL | Local styles load; no hosted asset check was possible. |
| Every form | FAIL | There is no form; deployed-site requirement is not applicable until a URL exists. |
| Mobile layout | FAIL | Local browser viewport could not be set below 400 px; hosted mobile layout was not tested. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| E1 | `evidence/local-preview-desktop.png` and `local-preview-mobile-400px.png` are local captures only; deployed launch screenshots are still absent. |
| E2 | `evidence/local-preview-kk.png`, `local-preview-ru.png` and `local-preview-en.png` are not hosted captures; deployed language screenshots are still absent. |
| A1 | Only one implementation prompt exists in this work log; six complete phase-specific exchanges were not provided. |
| L11 | No second person tested the site; a human test and correction record are missing. |
| L13 | No separate reviewer agent was used; only a not-sent status is recorded, not review findings. |
| L14 | No HTTPS URL, launch date, release tag or hosted checks can be truthfully reported. |
| L15 | The required 400-600-word reflection must be written by the student; it is not generated here. |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
Not supplied: the student must write this reflection independently; an assistant-generated personal reflection would not satisfy the assignment.
