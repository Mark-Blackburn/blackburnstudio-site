import type { PreparedContactSubmission } from "./contactSubmission";

/** Stable source values are mapped to CRM field/option IDs server-side. */
export function buildCrmEnquiry(
  submission: PreparedContactSubmission,
  eventId: string,
  submittedAt: Date,
) {
  const fields = {
    services: [...submission.services],
    setup: submission.setup,
    contact_method: submission.contactMethod,
    timing: submission.timing,
    required_date: submission.requiredDate,
  };
  const event = {
    version: 1 as const,
    eventId,
    submittedAt: submittedAt.toISOString(),
    contact: {
      name: submission.name,
      email: submission.email,
      phone: submission.phone,
    },
    enquiry: {
      title: "Blackburn Studio website enquiry",
      message: submission.message,
      details: [
        "Services: " + fields.services.join(", "),
        "Current setup: " + fields.setup,
        "Preferred contact method: " + fields.contact_method,
        "Timing: " + fields.timing,
        "Required date: " + fields.required_date,
      ].join("\n"),
    },
  };
  // Keep source fields separate until the CRM mapping contract is implemented.
  // Persist event and fields together before delivery; never regenerate IDs on retry.
  return { event, fields };
}
