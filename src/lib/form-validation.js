export const MAX_NAME_PART_LENGTH = 20;
export const MAX_FULL_NAME_LENGTH = 40;
export const MAX_MESSAGE_LENGTH = 2000;
export const DEFAULT_COUNTRY_CODE = "+91";

export const COUNTRY_CODES = [
  { iso: "IN", name: "India", dialCode: "+91", minDigits: 10, maxDigits: 10 },
  { iso: "US", name: "US / Canada", dialCode: "+1", minDigits: 10, maxDigits: 10 },
  { iso: "GB", name: "United Kingdom", dialCode: "+44", minDigits: 10, maxDigits: 11 },
  { iso: "AE", name: "United Arab Emirates", dialCode: "+971", minDigits: 9, maxDigits: 9 },
  { iso: "AU", name: "Australia", dialCode: "+61", minDigits: 9, maxDigits: 10 },
  { iso: "SG", name: "Singapore", dialCode: "+65", minDigits: 8, maxDigits: 8 },
  { iso: "DE", name: "Germany", dialCode: "+49", minDigits: 10, maxDigits: 12 },
  { iso: "FR", name: "France", dialCode: "+33", minDigits: 9, maxDigits: 10 },
  { iso: "SA", name: "Saudi Arabia", dialCode: "+966", minDigits: 9, maxDigits: 9 },
  { iso: "QA", name: "Qatar", dialCode: "+974", minDigits: 8, maxDigits: 8 },
  { iso: "KW", name: "Kuwait", dialCode: "+965", minDigits: 8, maxDigits: 8 },
  { iso: "OM", name: "Oman", dialCode: "+968", minDigits: 8, maxDigits: 8 },
  { iso: "BH", name: "Bahrain", dialCode: "+973", minDigits: 8, maxDigits: 8 },
  { iso: "NL", name: "Netherlands", dialCode: "+31", minDigits: 9, maxDigits: 10 },
  { iso: "IE", name: "Ireland", dialCode: "+353", minDigits: 9, maxDigits: 10 },
  { iso: "NZ", name: "New Zealand", dialCode: "+64", minDigits: 8, maxDigits: 10 },
  { iso: "JP", name: "Japan", dialCode: "+81", minDigits: 10, maxDigits: 11 },
  { iso: "KR", name: "South Korea", dialCode: "+82", minDigits: 9, maxDigits: 11 },
  { iso: "CH", name: "Switzerland", dialCode: "+41", minDigits: 9, maxDigits: 9 },
  { iso: "SE", name: "Sweden", dialCode: "+46", minDigits: 7, maxDigits: 10 },
  { iso: "ZA", name: "South Africa", dialCode: "+27", minDigits: 9, maxDigits: 10 },
  { iso: "MY", name: "Malaysia", dialCode: "+60", minDigits: 9, maxDigits: 10 },
  { iso: "ID", name: "Indonesia", dialCode: "+62", minDigits: 9, maxDigits: 12 },
  { iso: "BR", name: "Brazil", dialCode: "+55", minDigits: 10, maxDigits: 11 },
  { iso: "NP", name: "Nepal", dialCode: "+977", minDigits: 10, maxDigits: 10 },
  { iso: "LK", name: "Sri Lanka", dialCode: "+94", minDigits: 9, maxDigits: 9 },
  { iso: "BD", name: "Bangladesh", dialCode: "+880", minDigits: 10, maxDigits: 10 }
];

const COUNTRY_BY_DIAL_CODE = new Map(
  COUNTRY_CODES.map((entry) => [entry.dialCode, entry])
);

const LETTERS_ONLY_NAME_REGEX = /^[A-Za-z]+(?: [A-Za-z]+)*$/;
const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

/**
 * Resolve country code metadata, defaulting to India (+91).
 */
export function getCountryCodeRule(dialCode) {
  return COUNTRY_BY_DIAL_CODE.get(dialCode) || COUNTRY_BY_DIAL_CODE.get(DEFAULT_COUNTRY_CODE);
}

/**
 * Live-filter a person's name input so only English letters and single spaces
 * remain and length never exceeds maxLen (default 20 characters).
 */
export function sanitizePersonName(value, maxLen = MAX_NAME_PART_LENGTH) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[^A-Za-z ]/g, "")
    .replace(/ {2,}/g, " ")
    .replace(/^ +/, "")
    .slice(0, maxLen);
}

/**
 * Live-filter phone input to ASCII digits only, capped by country maxDigits.
 */
export function sanitizePhoneDigits(value, maxDigits = 15) {
  if (typeof value !== "string") return "";
  return value.replace(/\D/g, "").slice(0, maxDigits);
}

/**
 * Validate a name part (First Name / Last Name) or combined Full Name.
 */
export function validatePersonName(
  value,
  label = "Name",
  { required = true, minLength = 2, maxLength = MAX_NAME_PART_LENGTH } = {}
) {
  const trimmed = typeof value === "string" ? value.trim() : "";

  if (!trimmed) {
    return required ? `${label} is required.` : "";
  }

  if (trimmed.length > maxLength) {
    return `${label} must be at most ${maxLength} characters.`;
  }

  if (!LETTERS_ONLY_NAME_REGEX.test(trimmed)) {
    return `${label} must contain letters only (no numbers or symbols).`;
  }

  if (trimmed.length < minLength) {
    return `${label} must be at least ${minLength} characters.`;
  }

  return "";
}

/**
 * Validate an email address format strictly (e.g., rejects plain strings like "ddddddd").
 */
export function validateEmailAddress(value) {
  const trimmed = typeof value === "string" ? value.trim() : "";

  if (!trimmed) {
    return "Email address is required.";
  }

  if (trimmed.length > 254 || trimmed.includes("..") || !EMAIL_REGEX.test(trimmed)) {
    return "Please enter a valid email address (e.g. name@example.com).";
  }

  return "";
}

/**
 * Validate a national phone number paired with a selected country dial code.
 */
export function validatePhoneNumber(
  digits,
  dialCode = DEFAULT_COUNTRY_CODE,
  { required = true } = {}
) {
  const cleanDigits = typeof digits === "string" ? digits.trim() : "";

  if (!cleanDigits) {
    return required ? "Phone number is required." : "";
  }

  if (!/^\d+$/.test(cleanDigits)) {
    return "Phone number must contain digits only.";
  }

  const rule = getCountryCodeRule(dialCode);
  const minDigits = rule ? rule.minDigits : 7;
  const maxDigits = rule ? rule.maxDigits : 15;

  if (cleanDigits.length < minDigits || cleanDigits.length > maxDigits) {
    if (minDigits === maxDigits) {
      return `Please enter a valid ${minDigits}-digit phone number for ${rule.name} (${rule.dialCode}).`;
    }
    return `Please enter ${minDigits} to ${maxDigits} digits for ${rule.name} (${rule.dialCode}).`;
  }

  if (/^0+$/.test(cleanDigits)) {
    return "Please enter a valid phone number.";
  }

  return "";
}

/**
 * Parse and validate an already-combined international phone string on the server,
 * such as "+91 9876543210" or "+14155550199".
 */
export function validateCombinedPhone(phoneValue, { required = false } = {}) {
  const raw = typeof phoneValue === "string" ? phoneValue.trim() : "";

  if (!raw) {
    return required ? "Phone number is required." : "";
  }

  const normalized = raw.replace(/[\s()-]+/g, " ").trim();
  const match = normalized.match(/^(\+\d{1,4})\s*(\d+)$/);

  if (match) {
    const [, dialCode, digits] = match;
    if (COUNTRY_BY_DIAL_CODE.has(dialCode)) {
      return validatePhoneNumber(digits, dialCode, { required: true });
    }
    if (digits.length < 7 || digits.length > 15 || /^0+$/.test(digits)) {
      return "Please enter a valid phone number (7 to 15 digits).";
    }
    return "";
  }

  const digitsOnly = raw.replace(/\D/g, "");
  if (/[A-Za-z]/.test(raw) || digitsOnly.length < 7 || digitsOnly.length > 15 || /^0+$/.test(digitsOnly)) {
    return "Please enter a valid phone number with country code.";
  }

  return "";
}

/**
 * Format country code + digits cleanly for API submission & database storage.
 */
export function formatPhoneWithCountryCode(dialCode, digits) {
  const cleanDigits = sanitizePhoneDigits(digits, 15);
  if (!cleanDigits) return "";
  const rule = getCountryCodeRule(dialCode);
  return `${rule.dialCode} ${cleanDigits}`;
}

/**
 * Validate a contact message body.
 */
export function validateMessageText(value, { required = true, minLength = 10, maxLength = MAX_MESSAGE_LENGTH } = {}) {
  const trimmed = typeof value === "string" ? value.trim() : "";

  if (!trimmed) {
    return required ? "Message is required." : "";
  }

  if (trimmed.length < minLength) {
    return `Please enter at least ${minLength} characters in your message.`;
  }

  if (trimmed.length > maxLength) {
    return `Message must be at most ${maxLength} characters.`;
  }

  return "";
}
