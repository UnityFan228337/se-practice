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
| CP3 Prototype | 2026-12-01 | Recorded in the prototype checkpoint commit; hash to be added at CP4 | None | Added the first working static multilingual page, locale data, responsive styling and run/deploy instructions. |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| none | No framework, template, icon set, external font, image or third-party library is used. | n/a |
| | | |
| | | |
| | | |
| | | |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | | |
| Copyright | | |
| False claims | | |
| Bias in generated text | | |
| Account security | | |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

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
| | | |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** (to be recorded after the prototype checkpoint commit)

The exact initial prompt:

```text
Create a complete, small static personal-portfolio landing page for the public GitHub account UnityFan228337. Use semantic HTML, responsive CSS, vanilla JavaScript and separate kk, ru and en JSON files. Include accessible same-page navigation, a language switch that preserves the current section, translated page title/metadata, a privacy note, and one GitHub contact link. Do not invent biography, education, projects, achievements, photos, email, phone, address or any other personal facts. Use no framework, tracking, credentials, form or external assets. Include run/deploy guidance and repository-specific agent instructions.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | No generated prototype code was removed in the initial-output commit; review was deferred to CP4. |
| Placeholder text | No Lorem ipsum or fictional name was added; biography/project sections explicitly disclose that verified details were not supplied. |
| Fabricated claims | No education, achievement or project facts; only the user-supplied public GitHub username is shown. |
| Exposed secrets | No credentials are included; student ID is not in `site/`. |
| Unnecessary packages | None; the site uses browser-native HTML/CSS/JavaScript and JSON only. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
