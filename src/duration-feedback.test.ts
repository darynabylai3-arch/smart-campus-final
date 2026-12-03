// Issue #2: regression tests for the booking limit and its user-facing message (Issue #1).
// Uses an empty booking list so only the duration rule is tested. Current time is 08:00.
// Limits come from MAX_BOOKING_MINUTES so the tests stay valid if the limit changes.
import { describe, expect, it } from "vitest";
import { checkAvailability } from "@/availability";
import { SAMPLE_ROOMS } from "@/sampleData";
import { MAX_BOOKING_MINUTES } from "@/timeUtils";

const NOW = 8 * 60;
const START = 12 * 60;
const room = SAMPLE_ROOMS[0];
const over = (minutes: number) => checkAvailability(room, START, START + minutes, NOW, []);

describe("Issue #2: over-limit regression", () => {
  it("one minute over the limit is unavailable with code TOO_LONG", () => {
    const d = over(MAX_BOOKING_MINUTES + 1);
    expect(d.status).toBe("unavailable");
    expect(d.code).toBe("TOO_LONG");
  });

  it("121-minute message names the requested duration and the limit", () => {
    const d = over(121);
    if (d.status !== "unavailable") throw new Error("expected unavailable");
    expect(d.reason).toContain("121");
    expect(d.reason).toContain(String(MAX_BOOKING_MINUTES));
  });

  it("message number is computed from the request: 180 minutes shows 180", () => {
    const d = over(180);
    if (d.status !== "unavailable") throw new Error("expected unavailable");
    expect(d.reason).toContain("180 minutes");
    expect(d.reason).not.toContain("121");
  });

  it("message tells the user to move the end time earlier", () => {
    const d = over(MAX_BOOKING_MINUTES + 1);
    if (d.status !== "unavailable") throw new Error("expected unavailable");
    expect(d.reason.toLowerCase()).toContain("end time");
  });

  it("boundary: exactly the limit is still available", () => {
    const d = over(MAX_BOOKING_MINUTES);
    expect(d.status).toBe("available");
  });
});
