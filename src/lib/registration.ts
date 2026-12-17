import { REGISTRATION_FEE_PER_EVENT } from "@/components/rewind/site-config";

export type EventSelection = {
  technicalEventIds: string[];
  nonTechnicalEventIds: string[];
};

export function updateEventSelection(
  selection: EventSelection,
  eventId: string,
  category: "technical" | "non-technical",
): EventSelection {
  if (category === "technical") {
    return { ...selection, technicalEventIds: [eventId] };
  }

  const isSelected = selection.nonTechnicalEventIds.includes(eventId);
  return {
    ...selection,
    nonTechnicalEventIds: isSelected ? [] : [eventId],
  };
}

export function validateEventSelection(selection: EventSelection): string | null {
  if (selection.technicalEventIds.length !== 1) {
    return "Select exactly one technical event before continuing.";
  }
  if (selection.nonTechnicalEventIds.length > 1) {
    return "Select no more than one non-technical event.";
  }
  return null;
}

export function calculateRegistrationFee(selection: EventSelection): number {
  if (validateEventSelection(selection)) return 0;
  return (
    (selection.technicalEventIds.length + selection.nonTechnicalEventIds.length) *
    REGISTRATION_FEE_PER_EVENT
  );
}
