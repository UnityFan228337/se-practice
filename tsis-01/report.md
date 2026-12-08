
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
| Vibe-coding platform and plan (`free` and its name)                                        |                                                              |
| Assistant (tool)                                                                             | Claude                                                       |
| Exact model (with its version, or `not displayed`)                                         | Sonnet 5.5                                                   |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework)                                     | HTML. CSS< JS                                                |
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
| FR-08 | The website must not store personal data or use tracking tools without explicit user consent |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID     | Quality        | Non-functional requirement (measurable)                                                                                                            |
| ------ | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| NFR-01 | Responsiveness | Must display correctly at widths from 320 to 1920 px withoutThe website must provide a resume download function in PDF format horizontal scrolling |
| NFR-02 | Security       | External links must use HTTPS and open in a newly controlled context to prevent reverse tabnabbing                                                 |
| NFR-03 | Security       | The contact form must validate input on the client and server and prevent HTML injection and spam                                                  |
| NFR-04 | Privacy        | The website must not use cookies or collect IP addresses without displaying consent and providing a rejection option                               |
| NFR-05 | Privacy        | The website must process search queries locally and must not send entered text to third-party services                                             |
| NFR-06 | Privacy        | The website must not store personal data or use tracking tools without explicit user consent                                                       |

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
| CP1 Requirements | 08.12.2026 | Not pushed yet | No specific project or technology information was supplied | Filled the baseline, requirements, user stories, acceptance criteria, and backlog                  |
| CP2 Design       | 15.12.2026 | Pending push   | —                                                         | Design the one-page structure, sections, navigation, and visual style                              |
| CP3 Prototype    | 22.12.2026 | Pending push   | —                                                         | Implement the main layout, project cards, animations, mobile layout, and navigation                |
| CP4 Quality      | 29.12.2026 | Pending push   | —                                                         | Test responsiveness, accessibility, usability, privacy, security, performance, and maintainability |
| CP5 Launch       | 05.01.2027 | Pending push   | —                                                         | Complete final testing and publish the portfolio websit                                            |

|  |  |  |  |  |
| - | - | - | - | - |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| ---- | -- | -- | -- | ---------------- | --------------------- |
|      |    |    |    |                  |                       |
|      |    |    |    |                  |                       |
|      |    |    |    |                  |                       |
|      |    |    |    |                  |                       |
|      |    |    |    |                  |                       |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail  | Decision      | Why                                |
| ------- | ------------- | ---------------------------------- |
| Public  | Study in KBTU | For someone it mark a good employe |
| Public  | Major         | HR should know for what i study    |
| Public  | Internship    | For expirience                     |
| Private | Personal life | I dont wanna show it               |
| Ommited | Projects      | I dont have enough                 |

### 3.3 Privacy and ethical risks

| Risk                   | What could go wrong on my site | What I did about it            |
| ---------------------- | ------------------------------ | ------------------------------ |
| Oversharing            | Nothing                        | I dont post anything about it  |
| Copyright              | Nothing                        | I try use only my items        |
| False claims           | Nothing                        | I check what i post            |
| Bias in generated text | Maybe                          | I will make it more plausible  |
| Account security       | Nothing                        | i just have not account system |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->
Telegram and github
---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
(paste here)
```

| Wireframe | File in `design/` |
| --------- | ------------------- |
| Desktop   |                     |
| Mobile    |                     |

### 4.2 Diagrams

| Diagram   | Kind                 | File in `design/` |
| --------- | -------------------- | ------------------- |
| Behaviour | use-case or sequence |                     |
| Structure | component or class   |                     |

### 4.3 Architecture

|                             |  |
| --------------------------- | - |
| Page or component structure |  |
| Navigation                  |  |
| Language switching          |  |
| Storage                     |  |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| - | -------- | ---------------------- | --------- |
| 1 |          |                        |           |
| 2 |          |                        |           |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --------- | ---------------- | ------- |
|           |                  |         |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for           | What I found and removed |
| -------------------- | ------------------------ |
| Unused code          |                          |
| Placeholder text     |                          |
| Fabricated claims    |                          |
| Exposed secrets      |                          |
| Unnecessary packages |                          |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| ------- | ---- | ------ | ------- | ------- |
|         |      |        |         |         |
|         |      |        |         |         |
|         |      |        |         |         |
|         |      |        |         |         |
|         |      |        |         |         |
|         |      |        |         |         |
|         |      |        |         |         |
|         |      |        |         |         |

### 6.2 Review and encoding

|                                                            |  |
| ---------------------------------------------------------- | - |
| How I reviewed the translations (and which tools assisted) |  |
| How the switch keeps the visitor on the same page          |  |
| `lang` attribute per language                            |  |
| UTF-8 and Kazakh letters checked on the deployed site      |  |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --------- | -------------- | ------- | ------ |
| AC-01     |                |         |        |
| AC-02     |                |         |        |
| AC-03     |                |         |        |
| AC-04     |                |         |        |
| AC-05     |                |         |        |
| AC-06     |                |         |        |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID   | Category | Steps | Expected | Observed | Result | Environment |
| ---- | -------- | ----- | -------- | -------- | ------ | ----------- |
| T-01 |          |       |          |          |        |             |
| T-02 |          |       |          |          |        |             |
| T-03 |          |       |          |          |        |             |
| T-04 |          |       |          |          |        |             |
| T-05 |          |       |          |          |        |             |
| T-06 |          |       |          |          |        |             |
| T-07 |          |       |          |          |        |             |
| T-08 |          |       |          |          |        |             |
| T-09 |          |       |          |          |        |             |
| T-10 |          |       |          |          |        |             |
| T-11 |          |       |          |          |        |             |
| T-12 |          |       |          |          |        |             |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| ---- | --------------- | ------ |
|      |                 |        |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| ------------- | --------------- | --------------- | ---------------- |
|               |                 |                 |                  |

### 7.5 Security and dependability

| Area                                           | Status | Evidence |
| ---------------------------------------------- | ------ | -------- |
| HTTPS                                          |        |          |
| Input validation                               |        |          |
| Secret handling                                |        |          |
| Authentication (`none`, or the threat model) |        |          |
| Graceful failure                               |        |          |
| Backup of source files                         |        |          |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context        | How I gave it |
| -------------- | ------------- |
| Requirements   |               |
| Repository map |               |
| Constraints    |               |
| Relevant files |               |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| - | ---------- | -------- | ------ | -------- |
| 1 |            |          |        |          |
| 2 |            |          |        |          |
| 3 |            |          |        |          |
| 4 |            |          |        |          |
| 5 |            |          |        |          |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

|                         |  |
| ----------------------- | - |
| Public URL (https://…) |  |
| Final commit            |  |
| Release tag             |  |
| Launch date             |  |
| Hosting limitations     |  |
| Known limitations       |  |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check                               | Result | Note |
| ----------------------------------- | ------ | ---- |
| Every language                      |        |      |
| Every navigation path               |        |      |
| Every asset (images, fonts, styles) |        |      |
| Every form                          |        |      |
| Mobile layout                       |        |      |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| ----- | ------------ |
|       |              |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
