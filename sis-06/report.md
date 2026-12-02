# SIS #06 — Report

**Name:** Yaroslav
**Group:** SITE
**Date:** 2026-12-02

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | SeatDesk — accepts fictional event-seat requests and confirms or rejects them |
| The feature (one line) | Reserve 1–4 seats for a fictional event |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | Python 3.15.2, standard library only |
| Low-code platform and plan | Google Sheets, free Google account |
| Assistant (tool) | GitHub Copilot (Copilot SDK in VS Code) |
| Exact model (with its version, or `not displayed`) | not displayed |
| Environment (OS, browser, editor, runtime versions) | Windows; Microsoft Edge; VS Code; Python 3.15.2 |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

A small event organizer needs to collect simple seat requests without spreadsheets or a database. The user enters a fictional attendee name and a whole-number seat count, and SeatDesk tells them whether the request is accepted. This project demonstrates that one feature can be implemented twice and compared under the same rules.

The feature is in scope for local, fictional requests: require a name from 1 to 50 characters, accept 1–4 seats inclusively, keep duplicate requests in a single local session, and present a clear success or error message. The code-based version validates and processes input before rendering text; the low-code version expresses the same rules with spreadsheet columns and formulas.

Out of scope are payments, real identities, authentication, inventory synchronization, real-time capacity limits, network APIs, and production reservations. This is intentionally a small and non-sensitive demonstration. No real student records, credentials, or public data are used. A forced storage failure is only a test double that proves the user-facing failure path, not a connection to an external system.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid name and 1–4 seats produce a confirmation naming both values | normal | Run T1, T2, T3 |
| AC2 | Zero or five seats show a range error and no reservation is stored | boundary | Run T4 |
| AC3 | An empty name or a non-integer seat count shows a clear validation error | invalid input | Run T5 |
| AC4 | A repeated identical request is rejected as a duplicate and does not add a record | repeated | Run T6 |
| AC5 | A name longer than 50 characters is rejected before processing | invalid input | Run T7 |
| AC6 | When reservation storage cannot save, the app reports a failure and adds no record | failure | Run T8 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `name`: text, 1–50 characters after trimming; `seats`: integer 1–4. No real personal data |
| Outputs | `RESERVED: {name}, seats={seats}` on success; a clear validation or failure message otherwise |
| Rules | Trim name; reject empty/overlong names; reject booleans, strings and non-integral seat counts; accept 1–4; reject an identical trimmed name and seat pair already in session |
| Error feedback | `Name is required`, `Name must be 50 characters or fewer`, `Seats must be a whole number`, `Seats must be between 1 and 4`, `Duplicate reservation`, or `Storage unavailable` |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | name=`Alice`, seats=`2` | `RESERVED: Alice, seats=2` |
| 2 | name=`Bob`, seats=`1` | `RESERVED: Bob, seats=1` |
| 3 | name=``, seats=`3` | `Name is required` |

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | `Alice`, `2` | `RESERVED: Alice, seats=2` | Pending first implementation run | NOT RUN | No Google Sheets account or live workbook in this environment | NOT RUN |
| T2 | boundary | `Bob`, `1` | `RESERVED: Bob, seats=1` | Pending first implementation run | NOT RUN | No live workbook; formula configuration is export-only | NOT RUN |
| T3 | boundary | `Cara`, `4` | `RESERVED: Cara, seats=4` | Pending first implementation run | NOT RUN | No live workbook; formula configuration is export-only | NOT RUN |
| T4 | boundary | `Dana`, `0` and `Dana`, `5` | `Seats must be between 1 and 4`; no record | Pending first implementation run | NOT RUN | No live workbook; formula configuration is export-only | NOT RUN |
| T5 | invalid | `Eve`, `2.5` | `Seats must be a whole number`; no record | Pending first implementation run | NOT RUN | No live workbook; formula configuration is export-only | NOT RUN |
| T6 | repeated | submit `Alice`, `2` twice | second: `Duplicate reservation`; one record | Pending first implementation run | NOT RUN | No live workbook; formula configuration is export-only | NOT RUN |
| T7 | invalid | name length `51`, seats `2` | `Name must be 50 characters or fewer`; no record | Pending first implementation run | NOT RUN | No live workbook; formula configuration is export-only | NOT RUN |
| T8 | error | storage raises `RuntimeError` | `Storage unavailable`; no record | Pending first implementation run | NOT RUN | No live workbook; formula configuration is export-only | NOT RUN |

---
