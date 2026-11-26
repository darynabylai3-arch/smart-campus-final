# Practice #12 — Code-based vs Low-code: Smart Campus Room Availability Checker

**Full name:** Abylay Daryn
**ID:** 24B031598
**Class time:** Thursday 14:00–17:00
**GitHub repository:** https://github.com/darynabylai3-arch/smart-campus-final
**Shared requirements sheet:** `practice12/REQUIREMENTS.md` (also in the repository)
**Live demo (code-based):** https://claude.ai/artifact/GcEzokzA2im8rMsJojKijc (the link is private until shared from the page's Share menu)

---

## 1. Summary

| Item | Result |
|---|---|
| Code-based: Eight shared test cases (T1–T8) | **8 / 8 passed** (`practice12/evidence/01_vitest.txt`) |
| Code-based: full Vitest suite | 68 / 68 passed (4 files) |
| Code-based: typecheck, lint, build | All exit 0 (`02_typecheck.txt`, `03_lint.txt`, `04_build.txt`) |
| Low-code: test table | **Not run** — no platform account created, no builder used |
| Recommendation | Code-based is the verified option. Low-code cannot be compared on measured evidence yet. |

---

## 2. Task #01 — Baseline

- **Version:** existing checker from earlier practices, commit `4d4d880` (baseline `89063a7` from `smart-campus-practice12` commit `b4edba3`).
- **Booking data:** fictional fixtures in `src/sampleData.ts` (read-only, not modified):

| Room | Blocked | Bookings |
|---|---|---|
| r1 Aurora Hall | no | 09:00–10:00, 12:00–13:00 |
| r2 Boreal Lab | no | 10:00–11:00, 14:00–15:00 |
| r3 Cedar Suite | **yes** | — |
| r4 Delta Studio | no | 08:00–09:00, 16:00–17:00 |
| r5 Echo Commons | no | 11:00–12:00 |

- **Expected behaviour:** rules in `src/availability.ts` (`checkAvailability`): AC1 start in future and start<end within the day; AC2 ≤ 120 min; AC3 blocked room unavailable; AC4 overlap unavailable, touching endpoints allowed; AC5 no mutation.
- **Existing checks run:** `npx vitest run` → 60/60 before my change (per earlier audit), now 68/68 with my new file.
- **Baseline screenshot:** `screenshots/01_app_desktop_1280.png` (desktop, 1280 px) and `screenshots/02_app_mobile_375.png` (375 px). Both captured from the production build (`npm run build`, served with `vite preview`).

---

## 3. Task #02 — Common contract

**User story:** As a student, I choose a room, a future start time and a duration (≤ 120 min), so that I see whether the room is Available or Unavailable and why.

**Inputs:** room id, start time (HH:MM), duration (minutes), blocked flag (from room data), current time, fictional bookings.
**Outputs:** `status` (available / unavailable), `code` (reason code), visible message.

**Six acceptance criteria (shared, unchanged):**

| ID | Criterion |
|---|---|
| AC1 | Start time must be in the future. |
| AC2 | Duration must be > 0 and ≤ 120 minutes. |
| AC3 | Overlapping bookings are unavailable. |
| AC4 | Blocked room is unavailable. |
| AC5 | Display a clear decision without changing existing bookings. |
| AC6 | Invalid input receives understandable feedback. |

**Common test inputs** are fixed in §5 before the test file was written.

---

## 4. Task #03 — Code-based implementation

- **Location:** `src/availability.ts` (pure rules), `src/timeUtils.ts`, `src/sampleData.ts`, UI in `src/App.tsx` and `src/components/`.
- **Separation:** validation and availability calculation live in `checkAvailability` / `getInputHints` (no DOM). Display is in components only.
- **Responsive UI:** the 375 px screenshot shows the full single-column layout (room cards, time inputs). The earlier audit measured no horizontal overflow at 375 px (`audit/evidence/13_cdp_measurements.json`).
- **Running result:** the 8 test outcomes in §5 (`screenshots/04_t1_t8_results.png`) and the app screenshots (§12).

---

## 5. Task #05 — Eight-case test table (code-based)

Test file: `src/practice12.test.ts`. Current time fixed at 08:00. Duration converted to end time as `end = start + duration`.

| # | Input | Expected | Observed (code) | Pass |
|---|---|---|---|---|
| T1 | Boreal Lab (r2), 11:00, 60 min | Available | `available`, code `AVAILABLE` | ✔ |
| T2 | Aurora Hall (r1), 09:30, 60 min | Unavailable (overlap) | `unavailable`, code `OVERLAP` | ✔ |
| T3 | Cedar Suite (r3, blocked), 10:00, 60 min | Unavailable (blocked) | `unavailable`, code `ROOM_BLOCKED` | ✔ |
| T4 | Delta Studio (r4), 10:00, 0 min | Validation error | `unavailable`, code `INVALID_RANGE` | ✔ |
| T5 | Delta Studio (r4), 10:00, 121 min | Validation error | `unavailable`, code `TOO_LONG` | ✔ |
| T6 | Delta Studio (r4), 07:00, 60 min | Validation error (past) | `unavailable`, code `PAST_START` | ✔ |
| T7 | Aurora Hall (r1), 10:00, 120 min | Available (touching ends) | `available`, code `AVAILABLE` | ✔ |
| T8 | Five checks above run on a copy of bookings | Bookings unchanged | JSON before = after, both original and copy | ✔ |

**Result: 8 / 8.** Source: `practice12/evidence/01_vitest.txt`.

Note on T4/T5/T6: the code returns `unavailable` with a reason code rather than throwing. I counted these as "validation error" because the decision is unavailable with a validation code (`INVALID_RANGE`, `TOO_LONG`, `PAST_START`).

---

## 6. Task #04 — Low-code implementation: NOT DONE

- No low-code builder (Appsmith, Budibase, TeleportHQ or Power Apps) was opened, and no account was created.
- Reason: creating accounts and checking free-plan limits needs the student's own login and browser session; I did not do that on their behalf.
- Therefore **no low-code test results, build time, screenshots or repair time exist**. Any low-code cell in the comparison below is left as "not measured".
- **Next step for the student (≈ 30–60 min):** pick one builder, check its free plan, then build: a room selector, start-time input, duration input, a data table of the §2 bookings, and a formula that returns Available/Unavailable with the same six rules. Record each requirement the platform cannot express (e.g. time arithmetic, blocked flag) under "Limitations". Run T1–T8 on it and note the results in a table identical to §5.

---

## 7. Task #06 — Comparison matrix

Only measured or directly observed values are filled in. Blanks are marked honestly.

| Criterion | Code-based | Low-code |
|---|---|---|
| Functional tests | **8 / 8** (T1–T8) | not run |
| Build and repair time | not timed in this run | not timed |
| Customization | Full control; rules are plain TypeScript (`availability.ts`) | Not evaluated (no platform used) |
| Security controls | Pure logic, no backend, no login, no secrets (checked in earlier audit); production `npm audit --omit=dev` had 0 vulnerabilities in the earlier audit; 24 dev-toolchain advisories remain (not fixed) | Not evaluated. Platform permissions, connector access and data hosting must be checked on the chosen platform. |
| Versioning / portability | Git repo, `package-lock.json`, runs with `npm ci` / `npm run build` | Not evaluated |
| Ongoing cost | $0 (local dev tooling only; no subscriptions bought) | Not evaluated. Free-plan limits not checked. |

**Gaps I did not measure:** setup time, implementation time, debugging time, time to repair, low-code results.

---

## 8. Task #07 — Security checklist (code-based, from Lecture #12)

| Check | Status | Evidence |
|---|---|---|
| Input validation (injection/XSS) | Inputs are parsed by `labelToMinutes` regex and numeric checks; output rendered by React (escapes text) | `src/timeUtils.ts`, `src/availability.ts` |
| Permissions / public sharing | No login, no sharing feature, no booking creation | `CLAUDE.md`, `README.md` |
| Secrets | None in repo; no `.env` | earlier audit §6 |
| Connector access | None | — |
| SCA (dependencies) | Production: 0 advisories (earlier audit). Dev tooling: 24 advisories, not fixed | `audit/evidence/05_baseline_audit.txt`, `06_full_audit.txt` |
| DAST (manual runtime) | Not performed as a security scan; the app was only loaded locally on `localhost` for screenshots | `screenshots/` |
| Third-party scanning | None performed (not authorised) | — |

---

## 9. Recommendation

For this scenario, the **code-based solution** is the only one with measured evidence: 8/8 tests pass, the rules are plain functions that are easy to test, and the project is under version control. The low-code track must be built and tested before it can be compared fairly. Until then, the recommendation is: **keep code-based**, and revisit only if the low-code run shows equal 8/8 with lower measured effort and acceptable security controls.

---

## 10. AI-use reflection

- Tool: Claude Code (model Haiku 5.5, `claude-haiku-5-5`).
- Used for: reading the assignment, running the existing checks, writing the 8-case test file, and drafting this report.
- Checked by: running the commands and reading the saved output. Test results above come from the saved Vitest run, not from the model's expectation.
- Limitation: the assistant did not run the low-code track or take screenshots, so those parts are left open rather than filled in.

---

## 11. Files produced in this run

- `src/practice12.test.ts` — new, 8 shared tests (no existing test or rule changed).
- `practice12/REQUIREMENTS.md` — shared requirements and acceptance-criteria sheet (user story, inputs, outputs, AC1–AC6, T1–T8).
- `practice12/REPORT.md` — this report.
- `practice12/evidence/01_vitest.txt`, `02_typecheck.txt`, `03_lint.txt`, `04_build.txt`, `05_practice12_verbose.txt` — saved command output.
- `practice12/screenshots/` — 01 desktop app, 02 mobile 375 px app, 03 Vitest results, 04 T1–T8 results.

Full paths: `/Users/darn/Documents/repos/smart-campus-final/practice12/REPORT.md`, `/Users/darn/Documents/repos/smart-campus-final/practice12/evidence/`.

---

## 12. Screenshots

**Figure 1. Desktop view, 1280 px** (`screenshots/01_app_desktop_1280.png`)

![Desktop view](screenshots/01_app_desktop_1280.png)

**Figure 2. Mobile view, 375 px** (`screenshots/02_app_mobile_375.png`)

![Mobile view at 375 px](screenshots/02_app_mobile_375.png)

**Figure 3. Full Vitest run** (`screenshots/03_vitest_results.png`)

![Vitest results](screenshots/03_vitest_results.png)

**Figure 4. Task #05 — T1–T8 results** (`screenshots/04_t1_t8_results.png`)

![T1–T8 results](screenshots/04_t1_t8_results.png)

Method note: the 375 px screenshot was taken inside a 375 px iframe because headless Chrome's minimum window width is larger than 375 px, which cut off the right side of the page in a first attempt.
