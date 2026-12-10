
# TSIS #01 — Report: Vibe-Coded Personal Website

**Name: Yaroslav**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

|                                                                                              |                                                              |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Vibe-coding platform and plan (`free` and its name)                                        | GitHub Copilot SDK in VS Code, free or existing account plan |
| Assistant (tool)                                                                             | GitHub Copilot SDK in VS Code                                |
| Exact model (with its version, or `not displayed`)                                         | not displayed                                                |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework)                                     | HTML, CSS, JavaScript, with no CSS framework                 |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh, Russian, English                                     |
| Hosting (InfinityFree, the subdomain)                                                        | InfinityFree, [tsis.free.nf/?i=1](https://tsis.free.nf/?i=1) |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

|                 |                                                                                           |
| --------------- | ----------------------------------------------------------------------------------------- |
| Target audience | HR                                                                                        |
| User goals      | Get knowedge about me                                                                     |
| Scope           | Make people interest in me                                                                |
| Constraints     | One page                                                                                  |
| Risks           | Outdated information, low mobile usability, and losing visitors due to unclear navigation |
| Exclusions      | Administrative panel, user accounts, and a multi-page website                             |

### 2.2 Requirements

At least 8 functional requirements:

| ID    | Functional requirement                                                                       |
| ----- | -------------------------------------------------------------------------------------------- |
| FR-01 | Animations                                                                                   |
| FR-02 | Links to profiles and contacts                                                               |
| FR-03 | Mobile port                                                                                  |
| FR-04 | An “About Me” section with skills                                                          |
| FR-05 | Project cards with descriptions, technologies, images, and links                             |
| FR-06 | Contact form                                                                                 |
| FR-07 | The website must provide a resume download function in PDF format                            |
| FR-08 | The website must allow visitors to filter projects by category |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID     | Quality        | Non-functional requirement (measurable)                                                                                                            |
| ------ | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| NFR-01 | Responsiveness | The layout must display correctly at widths from 320 to 1920 px without horizontal scrolling |
| NFR-02 | Usability | A first-time visitor must reach the About, Projects, and Contacts sections within three clicks |
| NFR-03 | Accessibility | Primary controls must support keyboard navigation, visible focus, alternative text, and semantic landmarks |
| NFR-04 | Privacy | The site must not use cookies or collect IP addresses without explicit consent |
| NFR-05 | Security | External links must use HTTPS and `rel="noopener noreferrer"`; form input must be limited and validated |
| NFR-06 | Performance | The homepage must become interactive within 2.5 seconds on a simulated 4G connection |
| NFR-07 | Maintainability | Projects and translations must be stored in separate data structures from the presentation components |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID    | As a … I want … so that …                                                                                          |
| ----- | --------------------------------------------------------------------------------------------------------------------- |
| US-01 | As a visitor, I want to browse featured projects so that I can quickly discover the developer’s strongest work       |
| US-02 | As a potential employer, I want to filter projects so that I can evaluate experience in a specific engine or language |
| US-03 | As a recruiter, I want to view education and experience on a timeline so that I can assess career progression         |
| US-04 | As a visitor, I want to view project galleries so that I can understand the visual quality and features               |
| US-05 | As a Russian-speaking visitor, I want to switch languages so that I can read the portfolio more comfortably           |
| US-06 | As a mobile visitor, I want to open projects and controls easily so that I can explore the website on a small screen  |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| -- | ----- | ----- | ---- | ---- |
|    |       |       |      |      |

| ID    | Story | Given                                                               | When                                         | Then                                                                                        |
| ----- | ----- | ------------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------- |
| AC-01 | US-01 | The visitor has opened the portfolio homepage                       | They open the Projects section               | Featured projects are displayed with titles, images, descriptions, technologies, and links  |
| AC-02 | US-02 | The project catalog is open and projects use different technologies | The employer selects a technology filter     | The catalog shows only projects that use the selected technology                            |
| AC-03 | US-03 | The recruiter opens the Education and Experience section            | They scroll through or open the timeline     | Education and work entries are displayed in chronological order with dates and descriptions |
| AC-04 | US-04 | The visitor opens a project card                                    | They select a gallery item                   | The selected image or video is displayed in a larger preview view                           |
| AC-05 | US-05 | The visitor opens the portfolio language switcher                   | They select Russian                          | The main interface and available content are displayed in Russian                           |
| AC-06 | US-06 | The visitor opens the website on a mobile device                    | They select the navigation menu or a project | The menu or project opens correctly and remains usable without horizontal scrolling         |

## 2.4 Backlog

| Item                                                           | Stories / requirements        | Priority | Iteration | Status  |
| -------------------------------------------------------------- | ----------------------------- | -------- | --------- | ------- |
| Add the main one-page layout and About Me section              | US-01, FR-04                  | must     | 1         | Planned |
| Add project cards with links and descriptions                  | US-01, FR-05                  | must     | 1         | Planned |
| Implement responsive mobile layout                             | US-06, FR-03, NFR-01          | must     | 1         | Planned |
| Add profile and contact links                                  | FR-02                         | must     | 1         | Planned |
| Implement scroll and interface animations                      | FR-01                         | should   | 2         | Planned |
| Add project filtering                                          | US-02                         | should   | 2         | Planned |
| Add the education and experience timeline                      | US-03                         | should   | 2         | Planned |
| Add project gallery                                            | US-04                         | should   | 2         | Planned |
| Implement resume download                                      | FR-07                         | must     | 2         | Planned |
| Implement Russian language switching                           | US-05                         | could    | 2         | Planned |
| Implement and validate the contact form                        | FR-06, NFR-02, NFR-03, NFR-04 | must     | 3         | Planned |
| Check privacy, accessibility, performance, and maintainability | NFR-05, NFR-06                | must     | 3         | Planned |

## 2.5 Checkpoints

| Checkpoint       | Date       | Commit         | Questions asked                                            | What changed                                                                                       |
| ---------------- | ---------- | -------------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| CP1 Requirements | 08.12.2026 | `4df93f2` | No specific project or technology information was supplied; GitHub projects and Kazakhtelecom were added later | Added the baseline, requirements, user stories, acceptance criteria, and backlog |
| CP2 Design       | 08.12.2026 | `e8737cf` | — | Added the sitemap, wireframes, UML diagrams, architecture, design decisions, and reuse information |
| CP3 Prototype    | 08.12.2026 | `7d46249` | — | Added the initial static one-page implementation, languages, navigation, project cards, resume, and contact form |
| CP4 Quality      | 08.12.2026 | `9ae460c` | — | Added static tests and completed report sections 5–7, plus accessibility and contrast corrections |
| CP5 Launch       | 08.12.2026 | `c7d6412` | — | The owner-provided public HTTPS site is now reachable. Public language and navigation checks were run on 2026-12-10; form delivery, exact 320 px verification, release-tag alignment, and source/deployed PDF consistency remain unresolved |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| ---- | -- | -- | -- | ---------------- | --------------------- |
| Header and language switcher | yes | yes | yes | Yaroslav / original interface text | Created for this portfolio |
| About Me text | yes | yes | yes | Yaroslav / truthful personal information | Permission from Yaroslav |
| Skills list | yes | yes | yes | Yaroslav / HTML, CSS, JavaScript, Git, PostgreSQL, SQL, C++, responsive design | Created from personal knowledge |
| GitHub project cards | yes | yes | yes | GitHub owner: UnityFan228337, public repository names | Public GitHub repository access |
| Kazakhtelecom internship entry | yes | yes | yes | Yaroslav / personal experience | Published with Yaroslav’s permission |
| Resume PDF | yes | yes | yes | Yaroslav / original document content | Created for Yaroslav |
| GitHub icon or external link | n/a | n/a | n/a | GitHub platform / UnityFan228337 | GitHub terms of use |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| ------- | ------------- | ---------------------------------- |
| Education at KBTU | Public | Relevant for HR and directly related to the target audience |
| Software engineering major | Public | Helps recruiters understand the candidate’s area of study |
| Kazakhtelecom internship | Public | Demonstrates professional experience |
| GitHub profile and repositories | Public | Provides direct evidence of practical work |
| Personal life | Omitted | It is unrelated to recruitment and does not need to be published |
| Phone number and exact home address | Omitted | They are unnecessary for this portfolio |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| ---------------------- | ------------------------------ | ------------------------------ |
| Oversharing | Personal or family information could create a privacy risk | Published only education, study direction, skills, internship, and public project links |
| Copyright | Images or text could be copied without permission | The interface uses original text and native code; no third-party photographs or copied templates were used |
| False claims | An employer could rely on inaccurate skills or experience | Project and internship claims are limited to truthful, provided information and are reviewed before publication |
| Bias in generated text | Automated wording could be overstated or misleading | AI-produced text was treated as a draft and translated, corrected, or verified manually |
| Account security | A future form backend or account could be compromised | No authentication is implemented; public source excludes credentials, keys, and private configuration |

### 3.4 Contact method

The contact options are a public GitHub profile and direct project links. They expose no phone number,
home address, private e-mail address, or account credentials. If a dedicated contact form is deployed,
it will validate input and require server-side handling before claiming that a message was delivered.
---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Home
├── Header and navigation
│   ├── About Me
│   ├── Skills
│   ├── Projects
│   ├── Experience
│   └── Contacts
├── About Me
├── Skills
├── Projects
│   └── Project details / gallery
├── Education and Experience
├── Resume download
├── Contact form
└── Language switcher
```

| Wireframe | File in `design/` |
| --------- | ------------------- |
| Desktop   | `design/wireframe-desktop.puml` — the language switcher is the first element at the top |
| Mobile    | `design/wireframe-mobile.puml` — the language switcher is the first element at the top |

### 4.2 Diagrams

| Diagram   | Kind                 | File in `design/` |
| --------- | -------------------- | ------------------- |
| Behaviour | use-case or sequence | `design/use-case.puml` |
| Structure | component or class   | `design/component.puml` |

### 4.3 Architecture

|                             | |
| --------------------------- | - |
| Page or component structure | The website is a static one-page application. The header and navigation, About Me, Skills, Projects, Experience, Resume, and Contact sections are separate HTML sections or reusable JavaScript-rendered components. |
| Navigation                  | Section links use anchor navigation and smooth scrolling. The header becomes a compact menu on mobile, and JavaScript closes the menu after navigation or an external-profile action. |
| Language switching          | Kazakh, Russian, and English text is stored in separate JavaScript objects or JSON-like data structures. Switching language updates visible text, metadata, and `html lang` without changing the current page position. |
| Storage                     | The portfolio does not require an account or database. Static content is stored in files or JavaScript objects; optional theme preference may be kept in localStorage, while no visitor forms or personal information are stored permanently. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| - | -------- | ---------------------- | --------- |
| 1 | Build the portfolio as a static one-page website with HTML, CSS, and JavaScript | A multi-page website or a framework-based SPA | The static approach is faster to deploy and maintain within the one-page constraint, but it requires additional JavaScript for filtering and language switching |
| 2 | Store English, Kazakh, and Russian text in shared language objects rather than duplicating complete pages | Separate HTML files for every language | Shared objects keep navigation and page structure consistent, but every new section must be translated and added to all language objects |
| 3 | Use semantic HTML sections and standard navigation controls instead of a complex terminal interface | A terminal-style portfolio with command input | Standard controls are more accessible and familiar to HR visitors, although they provide less experimental visual character |

### 4.5 Reused components

No external templates, CSS frameworks, icon sets, fonts, or JavaScript libraries have been selected for the implementation. The site should use native HTML, CSS, and JavaScript so that deployment remains simple and dependencies are minimal.

| Component | Where it is used | Licence |
| --------- | ---------------- | ------- |
| None | The complete interface and behavior | Not applicable |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `7d46249`

The exact initial prompt:

```text
Create a responsive one-page personal portfolio for Yaroslav as a static HTML, CSS, and JavaScript
website. Follow the requirements in report.md section 2: provide an About Me section with skills,
project cards with descriptions and links, a resume download, profile and contact links, a contact
form, entrance animations, and a responsive mobile layout. The interface must remain simple and
professional for HR visitors. Use semantic HTML, maintainable CSS, accessible controls, and separate
translations for Kazakh, Russian, and English. Do not invent achievements or project claims.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for           | What I found and removed |
| -------------------- | ------------------------ |
| Unused code          | I searched the initial source for unused template sections and added no JavaScript framework or package beyond the native implementation |
| Placeholder text     | I searched `site/` for Lorem ipsum, John Doe, Jane Doe, TODO, and FIXME; no matches were found |
| Fabricated claims    | The project text is limited to verifiable portfolio features and study information; no award or unverified employment claim was added |
| Exposed secrets      | I searched for API-key prefixes, private-key markers, cloud credentials, GitHub tokens, and common secret patterns; no matches were found |
| Unnecessary packages | The implementation uses native HTML, CSS, and JavaScript and has no npm dependencies or third-party runtime packages |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| ------- | ---- | ------ | ------- | ------- |
| Main navigation | navigation | Басты навигация | Главная навигация | Main navigation |
| About | navigation | Мен туралы | Обо мне | About |
| Projects | navigation | Жобалар | Проекты | Projects |
| Experience | navigation | Тәжірибе | Опыт | Experience |
| View project | button | Жобаны көру | Посмотреть проект | View project |
| Download resume | button | Резюмені жүктеу | Скачать резюме | Download resume |
| Required field | validation | Бұл өріс міндетті | Это поле обязательно | This field is required |
| Invalid e-mail | validation | Дұрыс электрондық пошта енгізіңіз | Введите корректный адрес электронной почты | Enter a valid e-mail address |
| Page title | metadata | Ярослав — Жеке портфолио | Ярослав — Личное портфолио | Yaroslav — Personal Portfolio |
| Meta description | metadata | Ярославтың жеке портфолиосы | Личное портфолио Ярослава | Personal portfolio for Yaroslav |
| About Me heading | content | Мен туралы | Обо мне | About Me |
| Project description | content | Жоба сипаттамасы және қолданылған технологиялар | Описание проекта и используемые технологии | Project description and technologies |
| Contact invitation | content | Менімен байланысыңыз | Свяжитесь со мной | Get in touch |
| Language switcher | button | Тіл: Қазақша | Язык: Русский | Language: English |

### 6.2 Review and encoding

|                                                            |  |
| ---------------------------------------------------------- | - |
| How I reviewed the translations (and which tools assisted) | I compared every visible label with the English source, reviewed Russian and Kazakh wording manually, and used the assistant only to prepare consistent draft translations |
| How the switch keeps the visitor on the same page          | The language buttons update the shared JavaScript translation object in place; they do not reload or navigate away from the current section |
| `lang` attribute per language                            | The switch updates `document.documentElement.lang` to `kk`, `ru`, or `en` and updates the page title and description |
| UTF-8 and Kazakh letters checked on the deployed site      | The source declares UTF-8 and the Kazakh text includes ә, ғ, қ, ң, ө, ұ, ү, һ and і; they require a final visual check after public deployment |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --------- | -------------- | ------- | ------ |
| AC-01 | US-01, FR-05 | T-01, T-04 | PASS |
| AC-02 | US-02, FR-08 | T-02 | PASS |
| AC-03 | US-03 | T-03 | PASS |
| AC-04 | US-04, FR-05 | T-05 | PASS |
| AC-05 | US-05 | T-06, T-07 | PASS |
| AC-06 | US-06, FR-03, NFR-01 | T-08 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID   | Category | Steps | Expected | Observed | Result | Environment |
| ---- | -------- | ----- | -------- | -------- | ------ | ----------- |
| T-01 | navigation | Open index.html and inspect the primary section links | Every primary section is linked by the navigation | Primary About, Projects, Experience, and Contact links were found | PASS | Local static source |
| T-02 | navigation | Inspect filter controls and project category attributes | All and technology filters are available | Filter controls and category attributes exist | PASS | Local static source |
| T-03 | navigation | Inspect the Experience section and timeline markup | A timeline section is present | Experience section and timeline markup were found | PASS | Local static source |
| T-04 | links | Check project and profile links plus the resume link | GitHub, external links, and PDF download are available | GitHub and resume links exist with no invented e-mail address | PASS | Local static source |
| T-05 | links | Inspect the resume link and local PDF artifact | The download link points to a PDF file | The link targets `resume.pdf`; the local file starts with the `%PDF-` header | PASS | Local static source |
| T-06 | language switching | Inspect the JavaScript language dictionaries | Kazakh, Russian, and English data exist | All three dictionary keys were found | PASS | Local static source |
| T-07 | language switching | Inspect buttons and language-update code | Switching updates text and the html language | KK/RU/EN buttons and `document.documentElement.lang` were found | PASS | Local static source |
| T-08 | responsive layout | Inspect the mobile breakpoint and desktop grid | Layout adapts below 760 px | A 760 px breakpoint and 3-column desktop grid exist | PASS | Local static source |
| T-09 | accessibility | Inspect landmarks, live status, and focus styles | Main, status, and keyboard focus are supported | Main landmark, aria-live, and `:focus-visible` were found | PASS | Local static source |
| T-10 | forms | Inspect form fields and e-mail validation | Required fields and valid e-mail format are enforced | Required fields and e-mail expression were found | PASS | Local static source |
| T-11 | browser compatibility | Inspect UTF-8 and viewport declarations | Modern browsers receive proper encoding and scaling | UTF-8 and responsive viewport metadata were found | PASS | Local static source |
| T-12 | error handling | Inspect reduced-motion and observer fallback code | Motion respects preferences and unsupported observers have a fallback | Both code paths exist | PASS | Local static source |
| T-13 | accessibility | Inspect every image element in the entry page | Every meaningful image has alternative text | No HTML image elements require alt text | PASS | Local static source |
| T-14 | deployed-site | Open the public HTTPS page, switch EN/RU/KK, visit all five section anchors, and request CSS, JavaScript, and PDF assets | The page and assets load; language controls update the document language; deployed assets match the released source | The public page rendered; all three language buttons updated `html lang` and the title; all five anchors navigated; CSS, JavaScript, and PDF returned 200. The hosted PDF is 51,469 bytes while the repository copy is 840 bytes, so deployment/source consistency failed | FAIL | Integrated browser, public HTTPS URL, 2026-12-10 |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| ---- | --------------- | ------ |
| TSIS checker (`python tests/check_tsis.py`) | Assignment structure and required report/evidence sections | Latest run: 26 PASS, 0 FAIL, 0 ERROR |
| Submission validator (`python tests/validate_submission.py`) | Submission declaration shape and consistency with the checker | Latest run: 14 PASS, 0 FAIL, 0 ERROR |

```text
SUMMARY pass=26 fail=0 error=0   (26 checks)
SUMMARY pass=14 fail=0 error=0   (14 checks)
```

The 13 initial T-01–T-13 entries were recorded source inspections, not a retained runnable site-test
suite. T-14 is an observed public-browser check. No claim is made that the static contact form sends
messages or that an exact 320 px hosted viewport was tested.

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| ------------- | --------------- | --------------- | ---------------- |
| Pending - classmate or recruiter | A second-person test could not be performed before implementation review | The test should cover navigation, language switching, mobile layout, and contact validation | No manual correction is claimed until another person executes the test |

### 7.5 Security and dependability

| Area                                           | Status | Evidence |
| ---------------------------------------------- | ------ | -------- |
| HTTPS | Pass for page delivery | The public HTTPS page and its CSS, JavaScript, and PDF endpoints returned successfully in the integrated browser on 2026-12-10; this does not verify the entire deployment |
| Input validation | Implemented locally | Required name, e-mail, and message fields plus an e-mail format expression are enforced in `site/script.js` |
| Secret handling | Implemented | No secret-like values or private configuration are present in `site/`; final repository scan was clear |
| Authentication (`none`, or the threat model) | None | The portfolio is public and does not require accounts or privileged content |
| Graceful failure | Partial | Reduced-motion styles and an `IntersectionObserver` fallback are included; the contact form does not deliver messages and the hosted PDF differs from the repository copy |
| Backup of source files | Implemented by Git | The initial implementation is committed, and additional source edits must remain in normal Git history before launch |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context        | How I gave it |
| -------------- | ------------- |
| Requirements   | The assistant received the section 2 baseline, FR/NFR IDs, stable user stories, acceptance criteria, and the one-page constraint |
| Repository map | The assistant received the `tsis-01/` structure, including `site/`, `design/`, `tests/`, `report.md`, and `submission.yml` |
| Constraints    | The assistant was instructed to use native HTML, CSS, and JavaScript, keep claims truthful, avoid secrets, and preserve `tsis-01` structure |
| Relevant files | Relevant context included `report.md`, `site/index.html`, `site/styles.css`, `site/script.js`, `README.md`, wireframes, UML source, and `check_tsis.py` |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Review the portfolio in site/index.html, site/styles.css, and site/script.js against its requirements,
security, accessibility, maintainability, and responsive behavior. Report only high-confidence issues.
Give exact file and line references, severity, and a recommended fix. Verify each finding against the
actual source rather than assuming a framework or external dependency. Do not modify files.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| - | ---------- | -------- | ------ | -------- |
| 1 | Add accessible preview buttons or project gallery controls | corrected | The first review found that project cards could not open the existing dialog because `.project-preview` elements were missing | Added preview buttons and `data-project` links to `site/index.html`; dialog handlers now find real cards |
| 2 | Use dark text on the light green primary button | accepted | The original white text on green failed the normal-text contrast requirement | Changed `.primary` text to `#061009` in `site/styles.css` |
| 3 | Set `aria-pressed` for project filters | accepted | Filter activation was visually obvious but not exposed to assistive technology | Added initial and dynamic `aria-pressed` values in HTML and `site/script.js` |
| 4 | Replace or reimplement the contact form as a real delivery method | corrected | The static form could validate input but could not send a message or use an empty `mailto:` address | The form now clearly reports that delivery is not configured instead of displaying false success |
| 5 | Add a server endpoint for contact delivery inside this static deployment | rejected | The course implementation can remain static, and no e-mail address or server configuration was provided; adding a fake backend would be deceptive | `site/script.js` keeps validation only and does not claim server delivery |
| 6 | Keep native HTML, CSS, and JavaScript without unnecessary runtime dependencies | accepted | Native technologies match the simple one-page constraint and keep deployment and cleanup straightforward | `site/` has no package manifest or third-party runtime library |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

|                         |  |
| ----------------------- | - |
| Public URL (https://…) | `https://tsis.free.nf/?i=2` — opened and checked in the integrated browser on 2026-12-10 |
| Final commit            | `c7d6412` — the owner-declared deployed source commit; the local cache-busting edit is not uploaded |
| Release tag             | `tsis-01-release` exists, but currently points to `92950cd`, not `c7d6412`; it must be aligned before claiming a matching release |
| Launch date             | 2026-12-08 — owner-declared |
| Hosting limitations     | The site is served over HTTPS. Hosting-panel access was not available during this check, so uploads and control-panel settings were not independently inspected |
| Known limitations       | The hosted PDF is 51,469 bytes versus 840 bytes in the repository; the contact form is validation-only; the current hosted HTML still references unversioned `styles.css`; exact 320 px mobile behavior and a second-person test remain unverified |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check                               | Result | Note |
| ----------------------------------- | ------ | ---- |
| Every language                      | PASS | On the public page, EN/RU/KK updated visible text, `html lang`, and title |
| Every navigation path               | PASS | About, Skills, Projects, Experience, and Contacts anchors all navigated |
| Every asset (images, fonts, styles) | FAIL | CSS (200, 74 rules) and JavaScript (200) loaded; PDF returned 200 but differs from the repository copy (51,469 vs 840 bytes) |
| Every form                          | FAIL | The static form validates input but does not deliver messages; the `mailto:` link has no recipient |
| Mobile layout                       | FAIL | At the browser's measured 488 px viewport, `scrollWidth` equaled `clientWidth`; the required exact 320 px hosted check is not yet verified |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| ----- | ------------ |
| none | The structural checker has no remaining FAIL/ERROR after the public launch record was added. The deployment limitations and FAIL results are listed explicitly in §9.1–§9.2; this does not mean every hosted behavior passed. |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

The portfolio changed significantly from the initial requirements to the current implementation.
At the beginning, the plan described a one-page HR-focused website with an About Me section,
project cards, links, a resume, a contact form, responsiveness and multilingual text. The first
usable static version preserved those requirements and replaced the temporary idea of a personal
game or terminal portfolio with a clear professional presentation. The implementation later added
the real GitHub repositories se-practice and Practice, Kazakhtelecom internship information,
PostgreSQL, SQL and C++ skills, and a black-green visual design with red and blue accents.

The design process separated the one-page structure into navigation, profile, skills, projects,
experience and contacts. I documented this structure with desktop and mobile wireframes, a use-case
diagram and a component diagram. Shared JavaScript language objects keep the Kazakh, Russian and
English interface consistent. HTML, CSS and JavaScript are kept in separate files, and project and
translation data are not repeated as three complete copies of the page.

The static smoke checks verified links, navigation, timeline markup, language dictionaries,
responsive CSS, form validation, fallback behavior and PDF output. Local HTTP checks confirmed
that the entry page and resume could be served. The checklist now has thirteen passing test rows,
but passing source checks are not the same as deployed-site checks. The public InfinityFree URL,
TLS certificate and hosted assets still need verification.

The agentic review found four high-confidence issues: missing project preview controls, a contact
form that could not deliver messages, insufficient primary-button contrast, and filters without
aria-pressed state. I corrected the preview controls, contrast and filter state. I rejected an
invented server backend because no recipient or server configuration was supplied, and instead
made the form clearly state that local validation is not message delivery.

Remaining limitations include the lack of a real e-mail recipient, public deployment and evidence
screenshots, a second-person usability test, and complete AI exchange records. Before launch, I
must test every language and navigation path on the public site, generate desktop, mobile and
language screenshots, create the release tag, and confirm the HTTPS certificate.

For the next improvement, I would add a real form endpoint or replace the form with a verified
e-mail link. I would also run browser automation for mobile widths and keyboard navigation, use
an accessibility checker, and have a recruiter or classmate complete a short usability test.
This release is prepared for public launch, but the external evidence must be completed before
submission. The final source, report and AI evidence should remain consistent with the release commit.
