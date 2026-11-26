// Practice #12, Task #05: the eight shared test cases (T1–T8), run against the code-based solution.
// Inputs are expressed as the shared contract does: start time, duration, blocked flag, fictional bookings.
// Current time is fixed at 08:00 so results do not depend on the wall clock.
import { describe, expect, it } from "vitest";
import { checkAvailability } from "@/availability";
import { SAMPLE_BOOKINGS, SAMPLE_ROOMS } from "@/sampleData";
import { labelToMinutes } from "@/timeUtils";
import type { Booking, Decision } from "@/types";

const NOW = labelToMinutes("08:00") as number;

function run(roomId: string, start: string, durationMin: number, bookings: Booking[] = SAMPLE_BOOKINGS): Decision {
  const room = SAMPLE_ROOMS.find((r) => r.id === roomId) ?? null;
  const s = labelToMinutes(start) as number;
  return checkAvailability(room, s, s + durationMin, NOW, bookings);
}

describe("Practice #12 shared test cases", () => {
  it("T1 valid free interval -> Available", () => {
    // Boreal Lab (r2) has bookings 10:00-11:00 and 14:00-15:00; 11:00-12:00 is free.
    const d = run("r2", "11:00", 60);
    expect(d.status).toBe("available");
    expect(d.code).toBe("AVAILABLE");
  });

  it("T2 overlap with an existing booking -> Unavailable", () => {
    // Aurora Hall (r1) has 09:00-10:00; 09:30-10:30 overlaps it.
    const d = run("r1", "09:30", 60);
    expect(d.status).toBe("unavailable");
    expect(d.code).toBe("OVERLAP");
  });

  it("T3 blocked room -> Unavailable", () => {
    // Cedar Suite (r3) is blocked in the fixtures.
    const d = run("r3", "10:00", 60);
    expect(d.status).toBe("unavailable");
    expect(d.code).toBe("ROOM_BLOCKED");
  });

  it("T4 duration = 0 -> validation error", () => {
    const d = run("r4", "10:00", 0);
    expect(d.status).toBe("unavailable");
    expect(d.code).toBe("INVALID_RANGE");
  });

  it("T5 duration = 121 minutes -> validation error", () => {
    const d = run("r4", "10:00", 121);
    expect(d.status).toBe("unavailable");
    expect(d.code).toBe("TOO_LONG");
  });

  it("T6 past start time -> validation error", () => {
    // Current time is 08:00; 07:00 is in the past.
    const d = run("r4", "07:00", 60);
    expect(d.status).toBe("unavailable");
    expect(d.code).toBe("PAST_START");
  });

  it("T7 adjacent non-overlapping interval -> Available", () => {
    // Aurora Hall (r1) has 09:00-10:00 and 12:00-13:00; 10:00-12:00 touches both ends and is allowed.
    const d = run("r1", "10:00", 120);
    expect(d.status).toBe("available");
    expect(d.code).toBe("AVAILABLE");
  });

  it("T8 booking data unchanged after checks", () => {
    const before = JSON.stringify(SAMPLE_BOOKINGS);
    const snapshot: Booking[] = JSON.parse(before);
    run("r1", "09:30", 60, snapshot);
    run("r2", "11:00", 60, snapshot);
    run("r3", "10:00", 60, snapshot);
    run("r4", "10:00", 121, snapshot);
    run("r1", "10:00", 120, snapshot);
    expect(JSON.stringify(SAMPLE_BOOKINGS)).toBe(before);
    expect(JSON.stringify(snapshot)).toBe(before);
  });
});
