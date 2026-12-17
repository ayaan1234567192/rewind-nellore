export const REGISTRATION_FEE_PER_EVENT = 100;

export const registrationConfig = {
  googleFormUrl: import.meta.env["VITE_GOOGLE_FORM_URL"]?.trim() ?? "",
  upiId: import.meta.env["VITE_UPI_ID"]?.trim() ?? "",
  upiQrUrl: import.meta.env["VITE_UPI_QR_URL"]?.trim() ?? "",
};

export function getGoogleFormUrl(value = registrationConfig.googleFormUrl): string | null {
  try {
    const url = new URL(value);
    if (
      url.protocol === "https:" &&
      (url.hostname === "docs.google.com" || url.hostname === "forms.gle")
    ) {
      return url.href;
    }
  } catch {
    return null;
  }

  return null;
}

export function getUpiQrUrl(value = registrationConfig.upiQrUrl): string | null {
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

export const contactConfig = {
  email: "",
  phone: "",
};

export const socialLinks = [
  { label: "Instagram", abbreviation: "IG", url: "" },
  { label: "YouTube", abbreviation: "YT", url: "" },
  { label: "LinkedIn", abbreviation: "in", url: "" },
];
