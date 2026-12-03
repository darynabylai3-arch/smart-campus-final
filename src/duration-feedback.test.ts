// Issue #2: regression tests for the 120-minute limit and its user-facing message (Issue #1).
// Uses an empty booking list so only the duration rule is tested. Current time is 08:00.
import { describe, expect, it } from "vitest";
import { checkAvailability } from "@/availability";
import { SAMPLE_ROOMS } from "@/sampleData";

const NOW = 8 * 60;
const room = SAMPLE_ROOMS[0];

describe("Issue #2: 121-minute regression", () => {
  it("121 minutes (720-841) is unavailable with code TOO_LONG", () => {
    const d = checkAvailability(room, 720, 841, NOW, []);
    expect(d.status).toBe("unavailable");
    expect(d.code).toBe("TOO_LONG");
  });

  it("121-minute message names the requested duration and the limit", () => {
    const d = checkAvailability(room, 720, 841, NOW, []);
    expect(d.status).toBe("unavailable");
    if (d.status !== "unavailable") return;
    expect(d.reason).toContain("121");
    expect(d.reason).toContain("120");
  });

  it("121-minute message tells the user to move the end time earlier", () => {
    const d = checkAvailability(room, 720, 841, NOW, []);
    if (d.status !== "unavailable") throw new Error("expected unavailable");
    expect(d.reason.toLowerCase()).toContain("end time");
  });

  it("boundary: exactly 120 minutes (720-840) stays available", () => {
    const d = checkAvailability(room, 720, 840, NOW, []);
    expect(d.status).toBe("available");
  });
});
