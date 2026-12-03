# Practice #13: Git, issue tracking and code review (Smart Campus)

Repository: https://github.com/darynabylai3-arch/smart-campus-final
Base commit before the change: `a81ac79` (Practice #12 final)
Final change commit: `d970c5c` on branch `fix/duration-feedback`
Pull request: https://github.com/darynabylai3-arch/smart-campus-final/pull/3 (status: open, approved)

## Team and roles

| Member | GitHub | Role |
|---|---|---|
| Author | darynabylai3-arch | Created issues #1, #2, #4; implemented the change; wrote tests; opened PR #3; answered review |
| Reviewer | alibekn6 | Human code review of PR #3; approved on `8a35df3` with non-blocking comments |

## Task 01: repository

- Git repository with README (setup and test commands) and `.gitignore`.
- Checked with `git check-ignore`: `node_modules`, `dist`, `.env` and `.DS_Store` are ignored. `git ls-files` shows no secrets.
- The repository already had Practice #12 history, so no new baseline commit was made. The baseline is `a81ac79`.

## Task 02: issues

| Issue | Title | Owner | Status |
|---|---|---|---|
| #1 | Improve feedback for booking duration over 120 minutes | darynabylai3-arch | Open; closes on merge of PR #3 |
| #2 | Add regression test for 121-minute booking | darynabylai3-arch | Open; closes on merge of PR #3 |
| #4 | Align Explain panel wording for over-120-minute bookings | darynabylai3-arch | Open (follow-up) |

Each issue has current behavior, expected behavior and acceptance criteria.

## Task 03: branch and implementation

- Branch: `fix/duration-feedback`
- Commits: `8a35df3` (change and tests), `d970c5c` (review fixes)
- Changed files: `src/availability.ts` (message text only), `src/duration-feedback.test.ts` (new)
- Booking logic and sample data are unchanged. Main was not pushed to directly.

## Task 04: tests

Baseline before the change (`a81ac79`): 68 tests, typecheck, lint pass.

| Check | Expected | Observed |
|---|---|---|
| New tests on old message | message tests fail | 2 failed (`expected 'Bookings cannot exceed 120 minutes.' to contain '121'`) |
| `npx vitest run` after change | all pass | 5 files, 73 tests passed |
| `npm run typecheck` | clean | exit 0 |
| `npm run lint` | clean | clean |
| `npm run build` | builds | `✓ built in 548ms` |
| Mutation: hardcode `121` in message | new tests catch it | 1 failed (`message number is computed from the request: 180 minutes shows 180`) |

Duration cases tested: 120 (boundary, available), 121 (unavailable, message), 180 (message shows the request value).

## Task 05: pull request

PR #3 links issues #1 and #2 (`Closes #1, closes #2`). Describes problem, changed files, test evidence and risks. Review was requested through the PR. The author did not approve their own PR.

## Task 06: human code review

Reviewer alibekn6, decision **Approve** on `8a35df3`.

Non-blocking notes and how they were handled:

| Note | Response |
|---|---|
| `Closes #1 and #2` links only #1 | Changed to `Closes #1, closes #2` |
| Explain panel still has old wording (`explainAvailability.ts:18`, `adapters.ts:54`) | Out of scope; follow-up issue #4 created and linked |
| Test only checks one duration | Added 180-minute case; limits derived from `MAX_BOOKING_MINUTES` |
| Before/after screenshot missing | Added below (desktop and 375 px) |
| Text change vs "keep existing texts" in AGENTS.md | Stated in PR: the text change is the one Issue #1 requires |

Open question for the reviewer: approval was given on `8a35df3`. The reviewer should re-check `d970c5c`.

## Task 07: AI-agent review (simulated, read-only)

Method: an AI assistant (Claude) reviewed the diff `8a35df3..d970c5c` in read-only mode with three perspectives. Every finding was checked against code or by a run. No findings were accepted without verification.

| # | Perspective | Finding | Evidence | Severity | Classification |
|---|---|---|---|---|---|
| 1 | Security | New message contains user-controlled input? | Message is built only from `end - start` (numbers) and a constant. Rendered as text by React. No new input path. | none | Confirmed: no issue |
| 2 | Performance | Message string work on hot path? | String is built only on the `TOO_LONG` branch, once per check. Negligible. | none | Confirmed: no issue |
| 3 | Tests | Test would still pass if the number were hardcoded? | Mutation run (`121` hardcoded): the 180-minute test fails. | — | Confirmed: test catches the defect |
| 4 | Tests | `toContain("121")` also matches e.g. `1210`? | Not reproduced; the message format makes this unlikely for this input. | nit | Unverified (minor, not changed) |
| 5 | Explain | New text may break the TOO_LONG keyword check in `contract.ts:38` | Keyword regex is `\b120\b\|too long\|\bexceed\w*`; new text contains `120`. | — | Checked: does not apply |

No finding was rated as a bug in the change.

## Task 08: background-agent task (hypothetical, for Issue #2)

Not executed. Written as a bounded task specification.

- **Goal:** add a regression test for a 121-minute request in `src/duration-feedback.test.ts`.
- **Allowed files:** `src/duration-feedback.test.ts`, read-only access to `src/availability.ts` and `src/timeUtils.ts`.
- **Allowed commands:** `npx vitest run`, `npm run typecheck`, `npm run lint`, `npm run build`, `npm audit --omit=dev`, read-only search.
- **Runtime limit:** 15 minutes, single run.
- **Sandbox:** isolated clone with the project's `package-lock.json`; no network except package registry for `npm ci`.
- **Forbidden:** secrets or `.env` files, production access, deployment or publishing, dependency changes, edits to existing assertions or acceptance criteria AC1–AC6, direct push or merge to `main`, `git push --force`, `git reset --hard`.
- **Required output:** a branch, a diff, test logs with real output, and a pull request description with the linked issue.
- **Human approval:** a teammate reviews the diff and PR; nothing merges without human approval.
- **Rollback:** close the PR and delete the branch. `main` is not touched, so nothing needs to be reverted there.

## Task 09: merge gate

| Gate | Status |
|---|---|
| Issue clear and linked to PR | Yes (#1, #2 linked; close on merge) |
| Diff focused; no secrets or unrelated changes | Yes (2 files) |
| Required tests pass; evidence visible | Yes (73 tests, typecheck, lint, build) |
| Reviewer questions answered | Yes (two inline comments answered in PR) |
| Human reviewer approves | Yes (alibekn6, on `8a35df3`) |
| Before/after screenshots at desktop and 375 px | Yes (see below) |

Merge status: not merged. Merge is left to the team's decision.

## Screenshots

Validation message for a 121-minute request (10:30–12:31, Aurora Hall):

| Before (`a81ac79`) | After (`d970c5c`) |
|---|---|
| `practice13/screenshots/before_desktop.png` | `practice13/screenshots/after_desktop.png` |
| `practice13/screenshots/before_mobile375.png` | `practice13/screenshots/after_mobile375.png` |

Before: `Bookings cannot exceed 120 minutes.`
After: `Requested duration is 121 minutes, but bookings can be at most 120 minutes. Move the end time earlier.`

At 375 px the new message wraps to four lines inside the result panel and stays readable. The dark band at the top of the full-page capture is the sticky page header, not a layout problem.

## Reflection: what collaboration changed

- The reviewer found the Explain panel mismatch, which the author had listed only as a risk. An issue now tracks it (#4).
- The reviewer's question about the test led to a second duration case. The mutation run shows that the earlier tests would have missed a hardcoded number.
- Approving on a specific commit and then pushing another commit means the approval no longer covers the final diff. Re-review of `d970c5c` is needed before merge.
