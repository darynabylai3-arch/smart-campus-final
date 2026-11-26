# Practice #12 — Shared requirements and acceptance criteria

Applies to both the code-based and the low-code solution. Scenario: one fictional campus room, a fixed set of existing bookings, no login, no payment, no real personal data.

## User story

As a student, I select a room, a future start time and a duration, so that I see whether the room is **Available** or **Unavailable** and the reason.

## Inputs

| Input | Type | Example | Notes |
|---|---|---|---|
| Room | one of 5 fictional rooms | Aurora Hall (r1) | Rooms and their blocked flags come from fixtures |
| Current time | HH:MM | 08:00 | Fixed in tests so results do not depend on the clock |
| Start time | HH:MM | 10:00 | Must be parseable |
| Duration | whole minutes | 60 | Converted to end = start + duration |
| Blocked flag | boolean | Cedar Suite = blocked | Taken from room data |
| Existing bookings | fixed list | see table below | Read-only |

**Fictional bookings (fixture, same for both solutions):**

| Room | Blocked | Bookings |
|---|---|---|
| r1 Aurora Hall | no | 09:00–10:00 Intro Lecture; 12:00–13:00 Faculty Meeting |
| r2 Boreal Lab | no | 10:00–11:00 Lab Session A; 14:00–15:00 Lab Session B |
| r3 Cedar Suite | **yes** | — |
| r4 Delta Studio | no | 08:00–09:00 Design Workshop; 16:00–17:00 Film Screening |
| r5 Echo Commons | no | 11:00–12:00 Open Seminar |

## Outputs

| Output | Type | Description |
|---|---|---|
| Availability | boolean (`available` / `unavailable`) | The decision |
| Reason code | enum | `AVAILABLE`, `NO_ROOM`, `INVALID_TIME`, `INVALID_RANGE`, `PAST_START`, `TOO_LONG`, `ROOM_BLOCKED`, `OVERLAP` |
| Visible message | text | Clear sentence shown to the student; for overlap it names the existing booking and its times |

## Acceptance criteria (shared, unchanged)

| ID | Criterion | Verified by (code-based) |
|---|---|---|
| AC1 | Start time must be in the future. | T6 (past start → `PAST_START`); AC1 rules in `src/availability.ts` |
| AC2 | Duration must be greater than zero and at most 120 minutes. | T4 (duration 0 → `INVALID_RANGE`), T5 (121 min → `TOO_LONG`) |
| AC3 | Overlapping bookings are unavailable. | T2 (09:30–10:30 in Aurora Hall → `OVERLAP`); T7 shows touching endpoints are allowed |
| AC4 | Blocked room is unavailable. | T3 (Cedar Suite → `ROOM_BLOCKED`) |
| AC5 | Display a clear decision without changing existing bookings. | T8 (bookings identical before and after checks) |
| AC6 | Invalid input receives understandable feedback. | Invalid cases T4–T6 return a reason code and message; UI feedback is checked by screenshot only (see note) |

**Note on AC6:** the code-based solution has an automated check for the decision and reason code. Visible feedback in the UI was checked only by screenshot (`screenshots/01_app_desktop_1280.png`, `02_app_mobile_375.png`), not by an automated UI test.

## Common test cases (T1–T8)

| # | Scenario | Expected |
|---|---|---|
| T1 | Valid free interval | Available |
| T2 | Overlap with an existing booking | Unavailable |
| T3 | Blocked room | Unavailable |
| T4 | Duration = 0 | Validation error |
| T5 | Duration = 121 minutes | Validation error |
| T6 | Past start time | Validation error |
| T7 | Adjacent, non-overlapping interval | Available |
| T8 | Booking data unchanged after checks | Unchanged |

Both solutions must run exactly these inputs. Expected outcomes must not be changed to fit one solution.

## Out of scope

- Real login, payments, booking creation, database, real personal data.
- Optional explanation feature from Practice #11 (not required).
