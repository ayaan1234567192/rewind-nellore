import { describe, expect, it } from "vitest";

import {
  calculateRegistrationFee,
  updateEventSelection,
  validateEventSelection,
  type EventSelection,
} from "@/lib/registration";
import { getGoogleFormUrl, getUpiQrUrl } from "@/components/rewind/site-config";

const emptySelection: EventSelection = {
  technicalEventIds: [],
  nonTechnicalEventIds: [],
};

describe("event selection and pricing", () => {
  it("requires exactly one technical event", () => {
    expect(validateEventSelection(emptySelection)).toBe(
      "Select exactly one technical event before continuing.",
    );
    expect(
      validateEventSelection({
        technicalEventIds: [],
        nonTechnicalEventIds: ["dancing"],
      }),
    ).toBe("Select exactly one technical event before continuing.");
  });

  it("calculates ₹100 for one technical event and ₹200 with one optional non-technical event", () => {
    const technicalOnly = { technicalEventIds: ["vibe-coding"], nonTechnicalEventIds: [] };
    const both = { ...technicalOnly, nonTechnicalEventIds: ["dancing"] };

    expect(calculateRegistrationFee(technicalOnly)).toBe(100);
    expect(calculateRegistrationFee(both)).toBe(200);
  });

  it("rejects multiple events in a category and selecting another event replaces the prior choice", () => {
    const invalidSelection = {
      technicalEventIds: ["vibe-coding"],
      nonTechnicalEventIds: ["dancing", "spot-events"],
    };
    expect(validateEventSelection(invalidSelection)).toBe(
      "Select no more than one non-technical event.",
    );

    const oneTech = updateEventSelection(emptySelection, "vibe-coding", "technical");
    const replacement = updateEventSelection(oneTech, "ctf", "technical");
    expect(replacement.technicalEventIds).toEqual(["ctf"]);

    const oneNonTech = updateEventSelection(replacement, "dancing", "non-technical");
    expect(
      updateEventSelection(oneNonTech, "spot-events", "non-technical").nonTechnicalEventIds,
    ).toEqual(["spot-events"]);
    expect(
      updateEventSelection(oneNonTech, "dancing", "non-technical").nonTechnicalEventIds,
    ).toEqual([]);
  });
});

describe("registration configuration", () => {
  it("accepts HTTPS Google Forms URLs and rejects malformed or unrelated URLs", () => {
    expect(getGoogleFormUrl("https://docs.google.com/forms/d/e/example/viewform")).toBe(
      "https://docs.google.com/forms/d/e/example/viewform",
    );
    expect(getGoogleFormUrl("https://forms.gle/example")).toBe("https://forms.gle/example");
    expect(getGoogleFormUrl("http://docs.google.com/forms/example")).toBeNull();
    expect(getGoogleFormUrl("https://docs.google.com.evil.example/forms")).toBeNull();
    expect(getGoogleFormUrl("not-a-url")).toBeNull();
  });

  it("accepts a safe HTTPS or same-origin QR image URL only", () => {
    expect(getUpiQrUrl("/images/rewind-upi-qr.png")).toBe("/images/rewind-upi-qr.png");
    expect(getUpiQrUrl("https://payments.example/qr.png")).toBe("https://payments.example/qr.png");
    expect(getUpiQrUrl("http://payments.example/qr.png")).toBeNull();
    expect(getUpiQrUrl("//payments.example/qr.png")).toBeNull();
  });
});
