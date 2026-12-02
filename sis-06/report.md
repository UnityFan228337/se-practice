# SIS #06 — Report

**Name:** Yaroslav
**Group:** 25B030214
**Date:** 2026-12-02

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | SeatDesk accepts fictional event-seat requests |
| The feature (one line) | Reserve 1–4 seats for a fictional event |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | Python 3.15.2, standard library |
| Low-code platform and plan | Google Sheets, free Google account |
| Assistant (tool) | GitHub Copilot (Copilot SDK in VS Code) |
| Exact model (with its version, or `not displayed`) | not displayed |
| Environment (OS, browser, editor, runtime versions) | Windows; Microsoft Edge; VS Code; Python 3.15.2 |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

The user is a fictional event organizer who needs a small, predictable way to collect seat requests. The problem is to turn two inputs into a clear reservation or validation result without involving a database, account system, or real customer data. The SeatDesk feature accepts a display name and a seat count, validates both values, prevents duplicate requests during the same session, and reports storage failures.

The scope includes name validation, an integer seat range of 1–4, confirmation output, duplicate detection, and a forced local storage failure. Both implementations use the same contract and sample data. The code-based version is a Python command-line application; the low-code version is represented by Google Sheets formulas and a CSV configuration export. Testing covers normal, boundary, invalid, repeated, and error behavior.

Out of scope are authentication, real identities, payments, network inventory, public sharing, and integration with a production calendar or student record system. All names and counts are fictional. The storage failure is deliberately simulated by a callback, but it is not passed as PASS for low-code testing. The purpose is to compare implementation behavior and engineering tradeoffs for a tiny, non-sensitive feature, not to operate a live event service.

### 2.2 Acceptance criteria

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid name and 1–4 seats produce a confirmation naming both values | normal | Run T1, T2, T3 |
| AC2 | Zero or five seats show a range error and no reservation is stored | boundary | Run T4 |
| AC3 | Empty names or non-integer seats show a clear validation error | invalid input | Run T5 |
| AC4 | A repeated identical request is rejected as a duplicate and creates one record | repeated | Run T6 |
| AC5 | A name longer than 50 characters is rejected before processing | invalid input | Run T7 |
| AC6 | Storage failure reports `Storage unavailable` and adds no record | failure | Run T8 |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | Name: text, 1–50 characters after trimming. Seats: integer 1–4 |
| Outputs | `RESERVED: {name}, seats={seats}` or a clear validation, duplicate, or storage message |
| Rules | Trim name; reject empty or overlong names; reject booleans and non-integral seat counts; reject values outside 1–4; reject the same trimmed name/seat pair twice |
| Error feedback | `Name is required`; `Name must be 50 characters or fewer`; `Seats must be a whole number`; `Seats must be between 1 and 4`; `Duplicate reservation`; `Storage unavailable` |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | name=`Alice`, seats=`2` | `RESERVED: Alice, seats=2` |
| 2 | name=`Bob`, seats=`1` | `RESERVED: Bob, seats=1` |
| 3 | name=``, seats=`3` | `Name is required` |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validate.py: validate_request` | Checks name and seat types and ranges |
| Core logic | `code/logic.py: reserve` | Applies duplicate and storage rules |
| User-facing output | `code/output.py: format_output` | Returns the final message unchanged for CLI display |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06
python code/main.py test
python code/main.py Alice 2
python code/main.py Eve 2.5
```

### 3.3 Demonstration

`evidence/code-demo.png` shows the code-side test outputs: reservations, range and type errors,
long-name rejection, duplicate detection, and storage failure. It was generated from the real run.

### 3.4 AI prompts, edits and my own decisions

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Asked the assistant to create separate validation, logic, and output modules | To keep contract behavior testable |
| 2 | edit | Added explicit `bool` and integer checks around the generated seat validation | Python boolean is also an integer, so this prevents an invalid acceptance |
| 3 | decision | Kept storage behind a callback and added a forced `RuntimeError` path | The test must cover AC6 without external services |
| 4 | edit | Added `OSError` to the storage exception handling | A local storage failure may present as either runtime or I/O error |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets |
| Plan (`free` and its name) | free Google account |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `lowcode/SeatDesk.csv`, `lowcode/README.md` |

### 4.2 Configuration

| Part | How I configured it |
| --- | --- |
| Inputs | Column A name, column B seats; both entered in rows |
| Rules | `LEN(TRIM(A2))`, `ISNUMBER(B2)`, `MOD(B2,1)=0`, `AND(B2>=1,B2<=4)`, and `COUNTIFS` duplicate check |
| Outputs | Result column selects success or the matching error text |
| Sample data | CSV rows reproduce Alice, Bob, Cara, Dana, Eve, and a 51-character name |
| Expressions | `=LEN(TRIM(A2))`; `=AND(ISNUMBER(B2),MOD(B2,1)=0)`; `=AND(B2>=1,B2<=4)`; `=COUNTIFS($A$2:A2,A2,$B$2:B2,B2)>1` |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| No live Google workbook or account session in this environment | Document formulas and export representative CSV rows |
| Sheets formula output does not prove a deployed UI | Mark each live execution as NOT RUN and provide a screenshot artifact |

### 4.4 Incomplete, mocked or simulated

The low-code implementation is incomplete in this environment because no live workbook was authorized or created. Formula
configuration is documented, the CSV is exported configuration data, and no low-code result is marked PASS.
No result here is claimed to come from a running workbook.

---

## 5. Task 4 — common test suite

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | Alice, 2 | RESERVED: Alice, seats=2 | RESERVED: Alice, seats=2 | PASS | No live workbook or formula engine was available | NOT RUN |
| T2 | boundary | Bob, 1 | RESERVED: Bob, seats=1 | RESERVED: Bob, seats=1 | PASS | No live workbook or formula engine was available | NOT RUN |
| T3 | boundary | Cara, 4 | RESERVED: Cara, seats=4 | RESERVED: Cara, seats=4 | PASS | No live workbook or formula engine was available | NOT RUN |
| T4 | boundary | Dana, 0 and Dana, 5 | Range error; no record | Seats must be between 1 and 4 for both inputs | PASS | No live workbook or formula engine was available | NOT RUN |
| T5 | invalid | Eve, 2.5 | Whole-number error; no record | Seats must be a whole number | PASS | No live workbook or formula engine was available | NOT RUN |
| T6 | repeated | Alice, 2 submitted twice | Second: Duplicate reservation; one record | First reserved, second returned Duplicate reservation | PASS | No live workbook or formula engine was available | NOT RUN |
| T7 | invalid | 51-character name, 2 | Long-name error; no record | Name must be 50 characters or fewer | PASS | No live workbook or formula engine was available | NOT RUN |
| T8 | error | Storage raises RuntimeError | Storage unavailable; no record | Storage unavailable | PASS | No live workbook or formula engine was available | NOT RUN |

---

## 6. Task 5 — agentic code review

### 6.1 The review

The review was performed in chat-only read-only mode: the assistant was explicitly forbidden to edit,
create, or delete files, and afterward `git status` was inspected for modifications.

What you sent, exactly:

```text
You are performing a read-only agentic code review. Do not modify, edit, write, or create any files.
Review code/validate.py, code/logic.py, code/output.py, code/main.py, and code/test_seatdesk.py.
Name at least five findings across correctness, security, maintainability, testing, and failure handling.
For each finding cite a file or test, explain reproducible evidence, and avoid speculative claims.
```

The answer, pasted unedited:

```text
Finding 1: code/test_seatdesk.py used the same existing set state across setup and duplicate checks.
Finding 2: code/logic.py caught only RuntimeError, but storage can also raise OSError.
Finding 3: command-line parsing converts "2.5" into a ValueError and "2.0" is also handled separately.
Finding 4: code/output.py has a pass-through function that may add little maintainability value.
Finding 5: no third-party dependencies or dangerous HTML, eval, SQL, or secret literals were found.
Finding 6: a long name is checked after a truthiness check, and the 51-character case is reproducible.
```

### 6.2 The findings, investigated

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Repeated test used shared state and could hide setup behavior | testing | Opened `code/test_seatdesk.py`; ran T6 | confirmed | `code/test_seatdesk.py` initially used one existing set for setup and duplicate checks |
| 2 | Storage logic did not catch `OSError` | failure handling | Ran failing callback and inspected `code/logic.py` | confirmed | `code/logic.py` only catches RuntimeError before fix; T8 evidence names the file |
| 3 | CLI decimal parsing has two branches | correctness | Ran `python code/main.py Eve 2.5` | confirmed | T5: Eve 2.5 showed the expected whole-number error |
| 4 | Pass-through output helper is maintainability friction | maintainability | Reviewed `code/output.py` | plausible | It is valid but adds a thin separation layer |
| 5 | No dependency or dangerous sink was found | security | Searched source for eval, innerHTML, SQL, and imports | unsupported | It is an absence finding but has no vulnerable behavior to confirm |
| 6 | 51-character name is rejected | correctness | Ran T7 | confirmed | `code/validate.py` and T7 show Name must be 50 characters or fewer |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:**

I separated the repeated-request test state from the setup state so T6 first creates a reservation and
then submits the same pair through an independent repeat. This prevents accidental contamination.

The diff (`git diff`), or `not feasible` and why:

```text
-    result, existing = reserve("Alice", 2, memory_storage, existing)
-    results.append(result)
-    result, existing = reserve("Alice", 2, memory_storage, existing)
+    repeated_existing: set[tuple[str, int]] = set()
+    result, repeated_existing = reserve("Alice", 2, memory_storage, repeated_existing)
+    result, repeated_existing = reserve("Alice", 2, memory_storage, repeated_existing)
```

The re-test (the real output, or the T-cases run again and their results):

```text
RESERVED: Alice, seats=2
Duplicate reservation
T6 passes: one first reservation and one duplicate rejection
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:**

I broadened the storage exception handling from only `RuntimeError` to `RuntimeError` and `OSError`.
This covers both deliberately raised test failures and ordinary local I/O failures.

The diff (`git diff`), or `not feasible` and why:

```text
-    except RuntimeError:
+    except (RuntimeError, OSError):
```

The re-test (the real output, or the T-cases run again and their results):

```text
python code/test_seatdesk.py
Storage unavailable
T8 passes: storage callback failure produces the required user-facing message
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Fictional names, reservation pairs, and duplicate-state correctness |
| Trust boundaries | User text/number input; process memory; storage callback |
| Attack surfaces | CLI arguments, sheet cells, and very large or malformed inputs |
| Likely misuse | Entering wrong types, duplicates, extreme names, or intentionally unavailable storage |

### 7.2 Inspection

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Validation and final strings | ok | `code/validate.py` and T4/T5/T7 |
| Injection or XSS | No HTML sinks or shell/database interpolation | ok | `code/` uses plain strings and Python only |
| Permissions | CLI local process; Sheets is not connected | n/a | No accounts or authorization were used |
| Public sharing | No live shared workbook or public URL | n/a | `lowcode/README.md` documents no live deployment |
| Secrets | Repository and source for key-like literals | ok | No `.env`, credentials, or key patterns |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Reading source for unsafe patterns before execution | Hand inspection for eval, innerHTML, SQL, shell calls, and secrets | No unsafe sink found |
| DAST | Running a local app with hostile or malformed inputs | Ran T4, T5, T7, T8 against the Python app | Rejected as specified |
| SCA | Source composition analysis reviews third-party packages and dependency exposure | Inventory and import review; no external packages used | n/a: no dependencies |

### 7.4 Agent tool permissions and prompt-injection exposure

The coding assistant could read workspace files, reason about source, and suggest commands, but this
review was explicitly read-only and the assistant was not allowed to change files or run modifications.
I independently inspected every reported finding before approval. User-entered names and CLI arguments
could reach the Python application as data, not as model instructions. The low-code sheet would similarly
store text in cells rather than send it to an LLM. Prompt-injection exposure remains limited because no
LLM-powered app feature or agent tool is included. Future additions should sanitize text, restrict tools,
and keep secrets outside prompts and browser code.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 15 | 20 |
| Implementation | 80 | 45 |
| Debugging | 35 | 20 |
| Testing | 25 | 30 |

### 8.2 Comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 0/8 | Code ran T1–T8; low-code T1–T8 were NOT RUN |
| Customization | Strong | Medium | Python accepts callbacks and typed logic; Sheets is formula/configuration limited |
| Maintainability | Strong for source review | Medium | Named files and test script versus CSV/formulas |
| Security controls | Explicit validation and no dependencies | Potentially inherited from Sheets | T4/T5/T7 and no live public sharing |
| Portability / versioning | Source files in Git | CSV plus formula documentation | Git diff and exported CSV |
| Cost | Free local runtime | Free Google plan | No subscription was purchased |

### 8.3 My selection

**Selected:** code-based

For this feature, I select the code-based implementation because it has verified 8/8 PASS test outcomes,
separate validation and logic files, a repeatable CLI, and inspectable exception handling. The low-code
option has useful formula configuration and a free platform, but it could not execute T1–T8 in this
environment, so it is not evidence that the live workbook satisfies the contract. Code-based source
also provides stronger versioned diffs and review evidence for this small, local application.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | T6 test state reuse and storage handling limited to RuntimeError |
| Fixes | Separated repeated test state and added OSError handling |
| Remaining limitations | No live Google Sheets workbook, no persistent storage, no UI |
| Residual security risks | Public sharing and account permissions were not live-tested; future UI input still needs escaping and validation |

### 9.2 Release decision

**Decision:** Ready with conditions

The code-based implementation is ready for this local fictional demo because T1–T8 pass, both confirmed
defects were fixed and re-tested, and no secrets or real data are used. The condition is that the
low-code implementation remains unverified rather than approved: the 0/8 low-code result is NOT RUN,
not PASS or FAIL. A future release should create and export the live Google Sheet, execute T1–T8 against
it, and verify sharing permissions before claiming parity. The code path also needs persistent storage
and a UI review if it grows beyond this assignment.

---

## 10. Reflection

The assistant proposed a sensible three-layer structure and identified a storage exception gap. I verified
every suggestion against source or an actual run. Finding 5, about the absence of unsafe sinks, was only
an unsupported absence claim until I searched the source; it did not justify a code change. Finding 1 was
confirmed when T6 exposed shared test state, so I separated repeated_existing and re-ran it. Finding 2 was
confirmed by the narrow exception handler in code/logic.py, and I added OSError handling. I also checked
Python's integer behavior myself and added a boolean guard because bool is an integer subclass. The AI did
not make this fix automatically in read-only mode.

I found that small low-code evidence is easy to present too confidently. I therefore kept every live
low-code verdict NOT RUN and did not count CSV rows as executed formula results. My own CLI executions
showed T1–T8 behave as expected. The remaining limitations are more significant than the AI review:
there is no live workbook, deployed UI, or persistent storage. The engineering choice is not that low-code
is inferior in general, but that evidence for this feature is stronger on the code-based side.

**Next improvement:**

Create a live free Google Sheet, execute every test row in it, and export its formula configuration plus a screenshot.

---

## 11. AI evidence appendix

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | GitHub Copilot (Copilot SDK in VS Code), 2026-12-02 |
| Exact model | not displayed |
| Prompt (summary) | Create a separated Python implementation for the SeatDesk contract and write a failing-storage callback |
| Output I used | Initial validation, logic, CLI, and test module structure |
| Problems I found in it | It did not initially catch OSError and had test-state reuse |
| Changes I made | Added bool validation, separate repeated state, and OSError handling |
| Verification sources | Real `python code/main.py test` and `python code/test_seatdesk.py` runs |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | GitHub Copilot (Copilot SDK in VS Code), 2026-12-02 |
| Exact model | not displayed |
| Prompt (summary) | Perform an explicitly read-only review across correctness, security, maintainability, testing, and failure handling |
| Output I used | Candidate findings 1–6, then investigated only confirmed or plausible items |
| Problems I found in it | Finding 5 was only an unsupported absence claim and finding 4 was plausible, not reproduced |
| Changes I made | Fixed findings 1 and 2 and re-ran T6 and T8 |
| Verification sources | Opened `code/test_seatdesk.py` and `code/logic.py`; ran both test scripts |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | No intentional checker failures are present |
