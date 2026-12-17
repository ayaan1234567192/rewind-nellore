import { describe, expect, it } from "vitest";
import { getCountdownParts } from "@/lib/countdown";

describe("getCountdownParts", () => {
  it("splits the remaining time into days, hours, minutes, and seconds", () => {
    expect(getCountdownParts(1_000, 273_907_000)).toEqual({
      days: 3,
      hours: 4,
      minutes: 5,
      seconds: 6,
    });
  });

  it("stays at zero after the target date has passed", () => {
    expect(getCountdownParts(2_000, 1_000)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    });
  });
});