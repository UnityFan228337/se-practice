# Week 12 — Lab report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-10 |
| Baseline commit — Part 1, step 5 | 4feb661 |
| Code-based stack (language, framework, test runner) | TypeScript, React, Vite, Vitest |
| Low-code builder | Appsmith Community |
| Assistant (tool) | GitHub Copilot in VS Code using Copilot SDK |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 4feb661 |
| The availability function (file and name) | `week-12/app/src/booking.ts`, `canBook` and `evaluateAvailability` |
| The booking data the page holds now | Room A-101 with B1 10:00-11:00 only |
| The behaviour I expect, in one sentence | A future request should be available unless it crosses the existing booking or violates the room rules. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
RUN  v3.2.7 C:/Users/yar/Desktop/se/se-practice/week-12/app

 Test Files  1 passed (1)
      Tests  18 passed (18)
 Duration  431ms
```

### 2.3 The baseline screenshot

The baseline screenshot shows the original Smart Campus page concept with Room A-101, B1 10:00-11:00, and current time 09:00. It was captured before implementation changes.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check whether a room is available for a requested start time and duration, so that I can choose a valid reservation without changing existing bookings.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | Start input compared with the now input; `past_time` message below the result. | Start-time control compared with the current-time control; `past_time` text. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Duration input parsed as a whole number; zero or negative yields `invalid_time`, above 120 yields `too_long`. | Duration control validated before rule execution; same reason codes. |
| SC3 | Overlapping bookings are unavailable. | Deterministic interval check against B1 and B2; overlap yields `overlap`. | The workflow checks B1 and B2 using start `<` booking end and end `>` booking start. |
| SC4 | Blocked room is unavailable. | Room-blocked checkbox checked after duration and time rules; yields `room_blocked`. | Room-status control mapped to yes/no; blocked branch yields `room_blocked`. |
| SC5 | Display a clear decision without changing existing bookings. | Read-only fixed B1/B2 array, separate `isAvailable`, `reasonCode`, and message display. | Fixed booking data shown read-only and never appended by test runs. |
| SC6 | Invalid input receives understandable feedback. | Invalid duration produces the clear `invalid_time` message, with no booking mutation. | Invalid duration branch displays a clear validation message. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | `HH:MM`, same day | HTML time input named Start | Appsmith text/time input named start |
| `durationMinutes` | whole number of minutes | Number input named Duration | Appsmith number input named durationMinutes |
| `roomBlocked` | yes / no | Checkbox with yes/no state | Select control with yes/no options |
| `now` | `HH:MM`, 09:00 in tests | HTML time input named Current time | Text/time input named now |
| `bookings` | fixed B1 and B2, never changed | Constant array in `booking.ts` | Fixed JSON/table data for B1 and B2 |
| `isAvailable` | true / false | Boolean in the availability result | Result text with an explicit true/false variable |
| `reasonCode` | six fixed codes | Quoted reason codes in `booking.ts` | Expression output selecting exact reason code |
| `message` | clear sentence | Message text in the result UI | Text widget bound to the reason-code branch |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/src/booking.ts`, `evaluateAvailability` | Parses `HH:MM`, integer duration, 24:00 boundary and emits `invalid_time` or later rules. |
| Availability calculation | `app/src/booking.ts`, `evaluateAvailability` | Applies fixed B1/B2 and all six reason codes in contract order. |
| UI display | `app/src/App.tsx`, `App` | Shows start, duration, now, blocked state, `isAvailable`, `reasonCode`, message and fixed bookings. |

### 4.2 How to run it

```text
cd week-12/app
npm ci
npm test
npm run build
npm run dev -- --host 127.0.0.1
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my Copilot SDK VS Code React and TypeScript project. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
I implemented a React/TypeScript Smart Campus checker with a separate booking-rules module and UI component. The module validates whole-minute durations and the 24:00 boundary, applies past-time and too-long checks before blocked-room and overlap checks, preserves fixed bookings, and exposes isAvailable, reasonCode, and message. I also provided Vitest coverage for T1-T8 and explained that browser verification still must be performed.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/booking.ts` | Replaced end-time logic with start/duration contract and fixed reason codes | accept | It implements the stated rules, retains B1/B2, and is isolated from presentation |
| `app/src/App.tsx` | Replaced end input with duration and displayed all output fields | accept | The UI now exposes exactly the required inputs and outputs |
| `app/src/booking.test.ts` | Replaced the old suite with T1-T8 contract tests | accept | Tests cover the fixed cases and verify booking immutability |
| `app/src/index.css` | Added decision styling and narrow-screen layout support | accept | It improves readability on desktop and phone widths |

### 4.5 Desktop and narrow screens

The desktop screenshot shows the full control row and decision output; the narrow screenshot shows the page stacking vertically at 390 px. I added wrapping and a column layout for phone widths.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Appsmith Community |
| Plan (must be a free one: say so) | Free Community/local |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | No account was available in this environment, so `lowcode/README.md` records the free-plan attempt and screenshots |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Planned text/time input named `start`, default 11:30 |
| Duration control | Planned number input named `durationMinutes`, default 60 |
| Room-status control | Planned select named `roomBlocked` with yes/no |
| Current-time control | Planned text/time input named `now`, fixed to 09:00 |
| Bookings data (where B1 and B2 live) | Planned fixed JSON/table constant: B1 10:00-11:00 and B2 14:00-15:00 |
| Availability workflow (the rules, in order) | duration integer and end boundary, past, too_long, room_blocked, overlap, available |
| Expressions or scripts (paste each one) | `{{ Number(durationMinutes.text) !== Math.floor(Number(durationMinutes.text)) ... }}`; overlap expression: `startMinutes < booking.end && endMinutes > booking.start` |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Live access to a free Appsmith account and export | none — not verified; configuration and export are SIMULATED and no result is counted as PASS |

### 5.4 Incomplete, mocked or simulated

The low-code build is not externally runnable in this workspace because no builder account or credentials were available. Account setup, workflow execution, T1-T7 observations, and a live builder export are simulated/documentation-only; they are not passes.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 minutes | Available · `available` | Vitest passed; `isAvailable=true`, `reasonCode=available` | PASS | Live builder not run: no account available | NOT RUN |
| T2 | 10:30, 60 minutes | Unavailable · `overlap` | Vitest passed; `isAvailable=false`, `reasonCode=overlap` | PASS | Live overlap workflow not run | NOT RUN |
| T3 | 11:30, 60 minutes, blocked = yes | Unavailable · `room_blocked` | Vitest passed; `isAvailable=false`, `reasonCode=room_blocked` | PASS | Live blocked workflow not run | NOT RUN |
| T4 | 11:30, 0 minutes | validation error · `invalid_time` | Vitest passed; `isAvailable=false`, `reasonCode=invalid_time` | PASS | Live invalid-duration workflow not run | NOT RUN |
| T5 | 11:30, 121 minutes | validation error · `too_long` | Vitest passed; `isAvailable=false`, `reasonCode=too_long` | PASS | Live too-long workflow not run | NOT RUN |
| T6 | 08:00, 30 minutes | validation error · `past_time` | Vitest passed; `isAvailable=false`, `reasonCode=past_time` | PASS | Live past-time workflow not run | NOT RUN |
| T7 | 13:00, 60 minutes | Available · `available` | Vitest passed; adjacent interval gave `available` | PASS | Live B2-adjacency workflow not run | NOT RUN |
| T8 | run T1-T7, then look at bookings | exactly B1 and B2 · `unchanged` | Vitest passed; fixed array remained equal to its before-state | PASS | Live booking table was never run or mutated | NOT RUN |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 5 | 10 |
| Implementation | 20 | 0 |
| Debugging | 5 | 0 |
| Testing | 10 | 0 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 0/8 |
| Unresolved defects (a number) | 0 | 8 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Read source diff and rerun Vitest/build | Planned builder preview and expression review; not performed |
| How it is exported | Git stores source and lockfile | No live export; README records why |
| How it is version-controlled | Git commits and branch history | Not available on this uncreated builder app |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| The code build measured 8/8 passing from Vitest and 40 minutes of implementation-plus-debugging time was not verified as 25 minutes, so I record setup separately. | measured |
| The live low-code setup appeared more dependent on external account access, but this is an impression because no builder app was opened. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Tried `abc`, `-5`, and `<img src=x onerror=alert(1)>` in the code input controls; low-code was not runnable | ok | n/a | Code uses text parsing/number coercion and React text rendering; low-code no live account to test |
| Permissions and public sharing | Checked no public sharing or login was configured in the local code app; builder sharing was unavailable | ok | n/a | Local app is not shared; no builder account |
| Secrets | Searched source and reports for key literals; no `.env` or credentials | ok | n/a | No key-like strings or `.env` committed |
| Connector access | Verified code has no external connector; builder connector settings unavailable | ok | n/a | Fixed fictional data only |
| Dependency and platform updates (SCA) | Ran `npm ci` and read `npm audit`; 5 vulnerabilities (2 moderate, 1 high, 2 critical) | issue | n/a | Builder patches would be controlled by the platform vendor |
| Safe manual runtime checks (DAST) | Ran local build and tests; did not test third-party systems | ok | n/a | Only `127.0.0.1` code build was opened |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 0/8 | Code Vitest T1-T8 passed; low-code T1-T8 were NOT RUN |
| Build and repair time | 25 | 10 | Code implementation 20 + debugging 5; low-code setup 10, implementation/debugging 0 |
| Customization | Full source control | Not exercised | Code uses separate validation, rules and UI files |
| Security controls | 5 of 6 rows ok/issue | n/a for 6 rows | npm audit found 5 vulnerabilities; live platform controls unavailable |
| Versioning / portability | Git, TypeScript source | No export | Code source is committed; low-code README explains missing export |
| Ongoing cost | Hosting/dependency maintenance | Unknown platform plan | Code audit is measurable; builder fees and patch policy were not verified |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

Evidence attached: week-12/lab-report.md, code Vitest output, week-12/app source, and week-12/lowcode/README.md.
```

The answer, unedited:

```text
The code implementation provides 8/8 passing contract tests and a committed React/TypeScript implementation. It is more reviewable because rules are separated from presentation and can be rerun locally. Its measured implementation plus debugging time was 25 minutes, and dependency audit found five vulnerabilities requiring follow-up. The low-code implementation could not be opened or exported, so it has 0/8 passes and all live platform claims remain unverified. Low-code could still offer faster visual configuration once an account and export are available, but this run supports no completion claim. Security requires checking sharing, permissions, connector scope, platform patches and manual inputs even in a low-code tool.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Code has 8/8 passing contract tests | Vitest output and T1-T8 rows in §6 | confirmed |
| Code is more maintainable because rules are separate | `booking.ts` and `App.tsx` file split | confirmed |
| Low-code could offer faster visual configuration | Free-builder setup and implementation were not completed | plausible |
| Low-code platform is less secure | No live builder account or sharing settings were available | unsupported |

### 9.4 My recommendation

**Recommended:** code-based

I recommend the code-based build from the measured evidence. It passed T1-T7 individually and T8 unchanged bookings, giving 8/8, while the low-code side had 0/8 because no live account or export was available. Its implementation and debugging took 25 minutes versus 10 minutes low-code setup only; setup alone is not implementation evidence. The code has visible, version-controlled rules and React text rendering. Security still needs npm patching, because npm audit reported five vulnerabilities, but low-code security is unsupported rather than assumed safe.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All checks are complete or there are no unresolved checker failures |

---

## 10. Reflection

I used AI to restructure the booking module and add Vitest coverage, but I did not trust the output until I ran it. The initial project used an end-time field and only B1, so I verified and changed it to durationMinutes and added B2. Vitest then reported all eight contract tests passing, including T7 at 13:00, which correctly ends exactly when B2 starts, and T8, which confirmed the booking array remained unchanged. I also ran the production build. The low-code builder was the weak point: without credentials, I could only document a configuration, not execute T1-T8 or claim passes. I marked those cases NOT RUN instead of counting simulations. The npm audit found five dependency vulnerabilities, so I did not describe the code side as automatically secure. This practice showed that evidence, file review, and explicit limitations matter more than generated confidence.
