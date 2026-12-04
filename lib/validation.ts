/**
 * Enquiry validation shared by the browser form and the API route, so the
 * same rules apply on both sides.
 */

export const CONFIGURATION_OPTIONS = [
  "Studio (1 RK)",
  "1 BHK",
  "2 BHK",
  "3 BHK (Jodi)",
  "Not sure yet",
] as const;

export type ConfigurationOption = (typeof CONFIGURATION_OPTIONS)[number];

export const INTENTS = ["general", "brochure", "price", "visit"] as const;
export type Intent = (typeof INTENTS)[number];

export type EnquiryInput = {
  name: string;
  phone: string;
  email: string;
  configuration: string;
  message: string;
  consent: boolean;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

const NAME_PATTERN = /^[\p{L}][\p{L}\p{M} .'-]*$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/;
const INDIAN_MOBILE = /^[6-9]\d{9}$/;
/** Numbers that pass the pattern but are almost always typed to get past a form. */
const PLACEHOLDER_NUMBERS = new Set(["9876543210", "9123456789", "6789012345", "7894561230", "9638527410"]);

/**
 * Reduces whatever the visitor typed or pasted ("+91 98765-43210",
 * "09876543210", "919876543210") to the 10-digit national number.
 * Returns the digits it could keep; validity is checked separately.
 */
export function normalizeIndianMobile(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 13 && digits.startsWith("091")) digits = digits.slice(3);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

/** Input-time cleanup for the phone field: digits only, prefix dropped, max 10. */
export function sanitizePhoneInput(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.length > 10) {
    if (digits.startsWith("091")) digits = digits.slice(3);
    else if (digits.startsWith("91")) digits = digits.slice(2);
    else if (digits.startsWith("0")) digits = digits.slice(1);
  }
  return digits.slice(0, 10);
}

export function validateIndianMobile(raw: string): string | undefined {
  const digits = normalizeIndianMobile(raw);
  if (!digits) return "Enter your mobile number.";
  if (digits.length !== 10) return "Enter all 10 digits of your mobile number.";
  if (!INDIAN_MOBILE.test(digits)) return "Indian mobile numbers start with 6, 7, 8 or 9.";
  if (/^(\d)\1{9}$/.test(digits) || PLACEHOLDER_NUMBERS.has(digits)) {
    return "This doesn't look like a real mobile number. Check it and try again.";
  }
  return undefined;
}

export function validateName(raw: string): string | undefined {
  const name = raw.trim().replace(/\s+/g, " ");
  if (!name) return "Enter your name.";
  if (name.length < 2) return "Your name needs at least 2 letters.";
  if (name.length > 60) return "Keep your name under 60 characters.";
  if (!NAME_PATTERN.test(name)) return "Use letters only in your name.";
  return undefined;
}

export function validateEmail(raw: string): string | undefined {
  const email = raw.trim();
  if (!email) return undefined; // optional
  if (email.length > 120 || !EMAIL_PATTERN.test(email)) return "Enter a valid email address, like name@example.com.";
  return undefined;
}

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = validateName(input.name);
  if (name) errors.name = name;
  const phone = validateIndianMobile(input.phone);
  if (phone) errors.phone = phone;
  const email = validateEmail(input.email);
  if (email) errors.email = email;
  if (input.configuration && !(CONFIGURATION_OPTIONS as readonly string[]).includes(input.configuration)) {
    errors.configuration = "Choose a configuration from the list.";
  }
  if (input.message.length > 600) errors.message = "Keep your message under 600 characters.";
  if (!input.consent) errors.consent = "Tick the box so our team can contact you.";
  return errors;
}

/** "9876543210" -> "+91 98765 43210" */
export function formatIndianMobile(digits: string): string {
  const d = normalizeIndianMobile(digits);
  return d.length === 10 ? `+91 ${d.slice(0, 5)} ${d.slice(5)}` : digits;
}
