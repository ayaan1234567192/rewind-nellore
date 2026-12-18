export const REGISTRATION_FEE_PER_EVENT = 100;

export const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeiee42WrQWkVa-xdhuSRFODBpcQYOY9-Dhb8Ntyw1XjdO1cA/viewform?usp=publish-editor";

export const registrationConfig = {
  googleFormUrl: GOOGLE_FORM_URL,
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

export const contactConfig = {
  email: "",
  phone: "",
};

export const socialLinks = [
  { label: "Instagram", abbreviation: "IG", url: "" },
  { label: "YouTube", abbreviation: "YT", url: "" },
  { label: "LinkedIn", abbreviation: "in", url: "" },
];
