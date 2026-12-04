/* =============================================================================
   FORM RULES — the same checks the backend applies
   (projenius-backend src/shared/utilities/contactRules.js). Every public form
   uses these, so people see the problem before they press Send.
   ============================================================================= */

export const PHONE_HINT = "Enter a 10-digit mobile number, or + and the country code if you are outside India.";
export const NAME_HINT = "Enter your name using letters only (2–60 characters).";

export function normalisePhone(value) {
  return String(value ?? "").replace(/[\s().-]/g, "");
}

/* Indian mobile: exactly 10 digits starting 6–9 (optionally +91 in front).
   Outside India: + and the country code. A leading 0 or a bare 91 is refused,
   so 11- or 12-digit numbers never pass. */
export function isValidPhone(value) {
  const phone = normalisePhone(value);
  if (/^[6-9]\d{9}$/.test(phone)) return true;
  if (/^\+91[6-9]\d{9}$/.test(phone)) return true;
  return /^\+(?!91)[1-9]\d{7,14}$/.test(phone);
}

/* Letters in any script (Tamil names work), spaces, . ' - ; 2–60 characters. */
export function isValidName(value) {
  const name = String(value ?? "").trim();
  if (name.length < 2 || name.length > 60) return false;
  if (!/^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u.test(name)) return false;
  return (name.match(/\p{L}/gu) || []).length >= 2;
}

/* Same rule as the backend (contactRules.js): only characters real addresses use. */
const EMAIL_RE = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
export function isValidEmail(value) {
  const email = String(value ?? "").trim();
  return email.length <= 254 && email.indexOf("@") <= 64 && EMAIL_RE.test(email);
}

/* Short answers (organisation, city, department…): up to `max` characters and
   at least one letter. Empty is fine here; "required" is checked separately. */
export function isValidShortText(value, max = 120) {
  const text = String(value ?? "").trim();
  if (!text) return true;
  return text.length <= max && /\p{L}/u.test(text);
}

/* Today's date as YYYY-MM-DD in India time, for date inputs' `min`. */
export function todayInIndia() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}
