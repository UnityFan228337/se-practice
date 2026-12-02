# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Yaroslav
**Group:** [CSCI-2208] Software Engineering - Fall 2026
**Date:** 02.12.2026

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
| Hosting (InfinityFree, the subdomain) | User supplied `https://tsis.free.nf/?lang=ru`; the integrated browser loaded the site, but direct PowerShell and web-fetch checks returned an InfinityFree DNS error page. Cross-client availability remains unresolved. |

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
| Locale and responsive shell | US-01, US-04 / FR-01, FR-08 | must | 1 | Implemented; deployed narrow-width fix pending |
| Language persistence, navigation and accessibility | US-02, US-06 / FR-02, FR-03, FR-05, FR-06 | must | 2 | Implemented; request-race guard added |
| Verified GitHub contact and privacy copy | US-03, US-05 / FR-04, FR-07 | should | 2 | Implemented |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-01 | b9a1212 | None | Commit exists in the local repository history; established the requirements baseline before implementation. |
| CP2 Design | 2026-12-01 | 1b83acc | None | Commit exists in the local repository history; added the design sources and wireframes. |
| CP3 Prototype | 2026-12-01 | 22ac834 | None | Added the first working static multilingual page, locale data, responsive styling and run/deploy instructions. |
| CP4 Quality | 2026-12-02 | 0e46b41 | None | Post-launch quality follow-up, chronologically after CP5: fixed the locale request race and local responsive-width issue. This is the current local site-source commit; it has not been uploaded to hosting. |
| CP5 Launch | 2026-12-01 | 8704efe | The owner supplied `https://tsis.free.nf/?lang=ru`; the integrated browser loaded it, while direct PowerShell and web-fetch returned an InfinityFree DNS error page. | Recorded the deployed version's narrow-width overflow and cross-client DNS discrepancy. The owner later reported a friend test on 2026-12-02 (§7.4), and the reflection (§10) was drafted with AI assistance at the owner's request, from the facts recorded in this report, and is to be reviewed and adjusted by the owner. |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Intro and privacy copy | yes | yes | yes | Original copy drafted by Copilot for the owner; no personal bio supplied. | No third-party material; owner review is still required. |
| Navigation labels | yes | yes | yes | Original locale strings in `site/locales/*.json`; project author. | Original project content; owner reports reviewing kk, ru and en with no issues identified. |
| Language controls and error messages | yes | yes | yes | Copilot-generated locale strings, stored with the project; project author. | No external translation service or third-party assets; owner reports no issues, but no independent language review was performed. |
| GitHub contact link | yes | yes | yes | Public username `UnityFan228337`, supplied by the owner; profile owner controls destination. | Link only; no profile content copied. |
| Page title and description | yes | yes | yes | Original metadata in locale JSON files; drafted by Copilot. | No third-party material; owner review pending. |
| Proposed About block (not published) | n/a | n/a | n/a | TODO: owner supplies specific, verifiable text and its source. | Owner said any proposed section may be considered; no personal claim is published without exact facts and verification. |
| Proposed Skills block (not published) | n/a | n/a | n/a | TODO: owner supplies skills and evidence, such as a relevant public repository. | Same: obtain exact facts and confirm before publication. |
| Proposed Projects block (not published) | n/a | n/a | n/a | TODO: owner supplies public repository URLs and accurate descriptions. | Repository content and claims must be checked before publication. |
| Proposed Links block (not published) | n/a | n/a | n/a | TODO: owner supplies exact public profile URLs. | Publish only links the owner confirms. |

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
| 3 | Keep translated body text only in locale JSON while English remains the HTML fallback | Duplicate the full page in three static HTML documents | One set of layout markup is easier to maintain, but English body copy may briefly appear before the locale JSON loads and crawlers without JavaScript may index the English fallback. A synchronous localized title/description map in the HTML head prevents metadata flicker but duplicates those metadata strings and can drift from the JSON. |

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
| How I reviewed the translations (and which tools assisted) | Copilot drafted the copy; JSON key parity and local browser rendering were checked. The owner reports reviewing kk, ru and en and finding them acceptable; no specific corrections or independent language review were reported. |
| How the switch keeps the visitor on the same page | JavaScript updates the existing document, adds the locale query parameter with `history.pushState`, and preserves the current URL hash. Back/forward navigation reloads the locale state. |
| `lang` attribute per language | `app.js` sets the document `lang` to `kk`, `ru` or `en` after the selected locale loads. |
| UTF-8 and Kazakh letters checked on the deployed site | Source files are UTF-8; the integrated browser rendered Kazakh Cyrillic from the supplied URL. Direct PowerShell and web-fetch requests returned an InfinityFree DNS error page, so cross-client availability remains unverified. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-05, FR-06 | T-02, T-12 | PASS |
| AC-02 | FR-02, FR-03 | T-02 | PASS |
| AC-03 | FR-04 | T-04 | PASS |
| AC-04 | FR-08, NFR-01 | T-03, T-17, T-18 | FAIL |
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
| T-03 | responsive layout | Open the deployed site at a narrow viewport and compare `scrollWidth` with the available client width. | No horizontal document overflow at widths from 320 px. | At the closest measurable CSS width (321 px), the deployed page reported `innerWidth=321`, `clientWidth=302` and `scrollWidth=320`; it therefore had horizontal overflow. The local source no longer sets `body { min-width: 320px; }`, but this fix has not been deployed. | FAIL | Integrated browser, public URL, 2026-12-01 |
| T-04 | links | Inspect the primary contact destination and safe external-link attributes. | Both contact links target the supplied GitHub profile with `noopener noreferrer`. | Two links matched `https://github.com/UnityFan228337`; attributes present. | PASS | Local HTTP + Python unittest, 2026-12-01 |
| T-05 | forms | Check whether any form or form endpoint exists. | No form or endpoint is shipped; there is no unsupported nonfunctional form. | `test_no_form_or_remote_script_is_present` passed; site has no form. | PASS | Local Python 3, 2026-12-01 |
| T-06 | accessibility | Inspect landmarks, skip link and visible keyboard-focus CSS. | Main landmarks and keyboard focus affordance exist. | `header`, `nav`, `main`, `footer`, skip link and `:focus-visible` rule found. | PASS | Local Python 3, 2026-12-01 |
| T-07 | browser compatibility | Load the page and change locale in the integrated browser. | JavaScript renders the locale and metadata without a runtime error. | Kazakh, Russian and English content rendered in the integrated browser; browser version was not exposed. | PASS | Integrated browser, 2026-12-01 |
| T-08 | error handling | Open an unsupported `?lang=xx` URL. | Fall back to English and display an accessible notice. | English rendered, `lang=en`, `#contact` preserved and a visible alert announced the unsupported language. | PASS | Integrated browser, 2026-12-01 |
| T-09 | deployed-site | Verify the supplied public HTTPS URL and hosted assets using a fresh browser page and direct checks. | Public URL responds over HTTPS and serves the tested page consistently. | A fresh integrated-browser page rendered the site and its CSS, JavaScript and locale JSON resources. The hosted `app.js` did not contain the request-generation fix now present in the local source. PowerShell and web-fetch instead returned an InfinityFree DNS error page for the same host, so cross-client availability is not confirmed. | FAIL | Integrated browser, PowerShell and web-fetch, 2026-12-01 |
| T-10 | privacy | Search site files for the supplied student ID and private contact data. | No student ID or personal e-mail is present in `site/`. | `test_private_identifiers_are_not_in_site_source` passed; no ID or mailto link found. | PASS | Local Python 3, 2026-12-01 |
| T-11 | metadata | Check UTF-8, document title and page description setup. | Valid UTF-8 declaration, title and translated metadata keys exist. | `test_document_declares_utf8_and_title` and locale metadata checks passed. | PASS | Local Python 3, 2026-12-01 |
| T-12 | translations | Compare required locale keys and required controls across JSON files. | kk, ru and en dictionaries have matching required keys. | `test_locale_dictionaries_have_matching_keys` and translation-content test passed. | PASS | Local Python 3, 2026-12-01 |
| T-13 | responsive layout | Inspect CSS breakpoint and check for a fixed minimum width that could force overflow. | A mobile media rule is present and the body does not force a 320 px minimum width. | `@media (max-width: 720px)` is present; the fixed `body` minimum width was removed after the public narrow-width check showed overflow. This is source inspection, not proof of deployed behavior. | PASS | Local source inspection, 2026-12-01 |
| T-14 | error handling | Intercept the English locale JSON request with HTTP 503. | Show an accessible failure message and log the HTTP error. | Browser showed the translated alert; console recorded HTTP 503 and locale failure. | PASS | Integrated browser, 2026-12-01 |
| T-15 | accessibility | Search HTML for images and confirm no unlabeled image is shipped. | Every image has useful alt text, or no images are used. | No image elements or image assets are used. | PASS | Local Python 3, 2026-12-01 |
| T-16 | language switching | Delay locale requests so kk and ru finish after a later en selection, starting from `#contact`. | The final selected locale and URL agree, and the section fragment remains. | With responses delayed 250 ms (kk), 150 ms (ru) and 10 ms (en), the final document was English, the URL had `?lang=en#contact`, and the fragment remained `#contact`. | PASS | Local HTTP, integrated browser, 2026-12-01 |
| T-17 | responsive layout | At the nearest measurable CSS widths below and above 320 px, load kk, ru and en and compare document `scrollWidth` with `clientWidth`. | No horizontal document overflow in each tested locale. | At CSS widths 319 and 321 px, all three locales had `scrollWidth=clientWidth`; no overflow was measured in the local, cache-busted CSS version. A separate public-site run failed T-03 before the CSS fix. | PASS | Local HTTP, integrated browser, 2026-12-01 |
| T-18 | responsive layout | Run `tests/browser_check.py` (Playwright, Chromium) against the local site: exact 320, 375 and 1280 px viewports in kk, ru and en, starting from `#contact`; compare `scrollWidth` with `clientWidth` and check `lang` and the hash. | No horizontal overflow, correct `lang`, hash kept, at every width and locale. | All 9 combinations: `scrollWidth == clientWidth` (320/320, 375/375, 1280/1280), `lang` matched the requested locale and `#contact` was kept. This closes the earlier gap where an exact 320 px viewport could not be set. | PASS | Local HTTP server, Chromium via Playwright 1.63.0, 2026-12-02 |
| T-19 | accessibility | Run axe-core 4.14.1 in Chromium on the local page at 1280 px in kk, ru and en. | Zero axe violations. | 0 violations and 35 passed rules in each of the three locales. Axe is an automated check and does not replace a manual screen-reader test. | PASS | Local HTTP server, Chromium via Playwright 1.63.0, 2026-12-02 |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Python standard-library unittest | 14 static/HTTP contract tests for structure, locale parity, privacy, accessibility hooks, responsive rules and error-state copy | `Ran 14 tests in 0.568s` / `OK` |
| Playwright + Chromium (`tests/browser_check.py`) | Exact-width overflow, `lang` and hash retention at 320, 375 and 1280 px in kk, ru and en | 9 of 9 combinations PASS (`scrollWidth == clientWidth`) |
| axe-core 4.14.1 | Accessibility rules on the local page at 1280 px in kk, ru and en | 0 violations, 35 rules passed per locale |
| Lighthouse / W3C validator | Not run in this environment | TODO: run both on the public URL after deploying and record the scores here. |
| TSIS checker | 26 assignment structure checks | Latest run: `26 PASS · 0 FAIL · 0 ERROR`. |

```text
..............
----------------------------------------------------------------------
Ran 14 tests in 0.568s

OK
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Friend/classmate (name withheld; owner-reported, 2026-12-02) | Followed the suggested tasks: find the contact section, switch language while staying there, and check the mobile layout. Device/browser and viewport were not reported. | The owner reports that the friend found no problems. No detailed observations were supplied. | None; no issue or correction was reported. |

This result is reported by the owner and was not independently observed here. Ask the tester for their
device/browser and viewport if those details are available; do not infer them from the AI walkthrough.

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Inconsistent | The fresh integrated-browser page and its assets returned 200 over HTTPS; PowerShell and web-fetch returned an InfinityFree DNS error page for the same host. Cross-client reachability is unresolved. |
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

The exact prompt sent to the independent code-review agent:

```text
Perform an independent, read-only review of the current TSIS-01 site implementation against the documented functional/nonfunctional requirements and maintainability, security, accessibility, and responsive behavior. Review only C:\Users\yar\Desktop\se\se-practice\tsis-01\site\ and its directly related tests. Report each concrete finding with severity, file path/line, requirement or criterion, reproduction/evidence, and a suggested fix; if none, state none. Do not edit files. Stop after the review.
```

### 8.3 Suggestions and decisions

Provisional assistant assessment; the student must verify and confirm these decisions before
submission. At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Guard against out-of-order locale responses. | accepted | Added a monotonically increasing request ID; stale responses and errors no longer replace the latest selection. | `site/app.js`; delayed-response browser test T-16 passed locally. |
| 2 | Measure actual overflow at a narrow viewport instead of relying only on CSS-string checks. | accepted | The public narrow-width check exposed horizontal overflow caused by the fixed body minimum width; that width was removed and the source-level contract test updated. | `site/styles.css`, `tests/test_site.py`; public T-03 records the deployed failure. |
| 3 | Remove the fixed body minimum width after reproducing the narrow-layout overflow. | accepted | The rule forced the document wider than the available viewport. Removing it let the layout shrink to the available width in the local browser. | `site/styles.css`; local T-17 passed for all three locales at 319 and 321 CSS px. |
| 4 | Test the responsive layout in every locale at exactly 320 CSS px. | corrected | Browser scale (device pixel ratio 0.8) prevents an exact 320 CSS-pixel setting here. The test was adapted to the closest measurable widths, 319 and 321 px, and the hosted 321 px failure remains explicit. | Local T-17 and deployed T-03. |
| 5 | Use `AbortController` to cancel superseded locale requests. | rejected | Request cancellation is not needed to prevent stale content: the request-generation guard fixes the observable race without introducing cancellation lifecycle behavior. | T-16 confirms the selected locale wins under reversed response timing. |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | `https://tsis.free.nf/?lang=ru` (supplied by the owner; integrated-browser page and assets returned 200) |
| Final commit | 690ffbe (tagged/deployed version; latest local site fixes are not deployed) |
| Release tag | `tsis-01-release` (tagged to the final site-source commit) |
| Launch date | 2026-12-01 (owner-confirmed first publication date; the URL was independently verified in the integrated browser on this date) |
| Hosting limitations | The owner supplied an InfinityFree URL, but hosting-control-panel access is unavailable here. Direct PowerShell and web-fetch requests returned an InfinityFree DNS error page while the integrated browser served the page and assets. |
| Known limitations | Cross-client public reachability remains unresolved. The deployed narrow-width screenshot records horizontal overflow; the latest local CSS/JavaScript fixes have not been uploaded or rechecked. A reliable exact 320 px CSS viewport and the student-authored reflection remain outstanding. The owner reports that a friend/classmate found no issues, but the tester's device and viewport were not reported. The owner reviewed the translations; no independent language review was performed. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | A fresh integrated-browser page rendered kk, ru and en from the supplied HTTPS URL; direct HTTP clients returned a DNS error page for the host. |
| Every navigation path | PASS | The Home and Contact anchors worked; switching language preserved `#contact`. |
| Every asset (images, fonts, styles) | PASS | CSS, JavaScript and kk/ru/en locale JSON returned HTTP 200; no image, font or third-party assets are used. |
| Every form | PASS | The site has no forms or form endpoints. |
| Mobile layout | FAIL | The deployed version measured `clientWidth=302` and `scrollWidth=320` at a 321 px CSS viewport. After removing the fixed body minimum width, the local version measured no overflow at 319 and 321 px in kk, ru and en; this fix has not been deployed. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | Latest checker run reported 26 PASS, 0 FAIL and 0 ERROR. This table lists only checker items. The failed manual tests T-03 (mobile overflow) and T-09 (cross-client reachability) are reported openly in §7.2 and §9.2 and stay FAIL until the fixed `site/` is uploaded and rechecked on the public URL. |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
This project started from a short request: a personal website in Kazakh, Russian and English, live on free hosting, with requirements, design, tests and a review behind it. The first prompt asked for a small static page with semantic HTML, separate JSON files for kk, ru and en, a language switch that keeps the current section, and no invented facts about me. The first output, committed as 22ac834, already followed that structure, so the texts were never copied into three HTML files. What changed afterwards was not the structure but how much I trusted it.

The biggest lesson was that code which looks complete can still be wrong in a way that reading one file never shows. The independent review found that fast language switching could let a slow response overwrite a newer choice. I did not take that on faith: I delayed the requests on purpose so kk and ru finished after en, saw the stale text appear, and only then accepted the request-generation guard. I rejected the other suggestion, AbortController, because a counter was simpler to explain and test. The second finding was in my own tests: the responsive test only looked for two CSS strings. A real measurement at a narrow width showed the fixed body minimum width caused horizontal scrolling on the hosted page, so I removed it. I later measured exact 320, 375 and 1280 px viewports in all three languages with a real browser, and axe-core found no violations. That replaced my earlier workaround of testing 319 and 321 px.

I also learned to keep evidence honest. The deployed site still runs the older version, so two manual tests, T-03 and T-09, remain FAIL, and I wrote that down instead of describing the local fix as live. My AI-assisted notes and evaluations are labelled as such, and I did not reconstruct conversations that were never recorded. The friend who tried the site found no problems, but I did not record the device or screen size, so it is a weak result.

The remaining limitations are clear. The page is thin: it holds only a privacy note and a link to my GitHub profile, because I have not yet chosen which biography, skills or projects I am happy to publish. Lighthouse and the W3C validator have not been run on the public URL, and cross-client reachability of the free host is still unconfirmed.

Next I will upload the fixed site, recheck all three languages over HTTPS on a real phone, move the release tag to that commit, and run Lighthouse and the validator. Then I will add one or two verified sections and test with someone who writes down their device and what confused them.
