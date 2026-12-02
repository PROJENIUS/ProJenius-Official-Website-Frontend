import { normalizeApiBase, resolveApiUrl } from "./apiUrl.js";

/* =============================================================================
   Public enquiry submission — POST /api/contact/enquiries
   -----------------------------------------------------------------------------
   The backend expects multipart form data with one field, "payload", holding
   the JSON enquiry (see projenius-backend enquiry.validation.js). Errors come
   back as { error: "..." }; success as { success, message, data }.
   ============================================================================= */

const API_BASE = normalizeApiBase(import.meta.env.VITE_API_BASE_URL?.trim(), import.meta.env.DEV);

export const ENQUIRY_UNAVAILABLE_MESSAGE =
  "Online submission is temporarily unavailable. Please contact us by phone or WhatsApp instead.";

/* Phone and email rules live in validation.js (same as the backend). */
export { isValidEmail, isValidPhone } from "./validation.js";

export function countWords(value) {
  return String(value || "").trim().split(/\s+/).filter(Boolean).length;
}

function findReferenceId(body) {
  const candidates = [body?.data?.referenceNumber, body?.data?.referenceId, body?.data?.reference, body?.data?.id, body?.data?._id, body?.referenceNumber, body?.referenceId, body?.id];
  const found = candidates.find((value) => typeof value === "string" && value.trim());
  return found ? found.trim() : "";
}

/* Resolves to { referenceId } on success; throws an Error whose message is
   safe to show to the visitor otherwise. */
export async function submitEnquiry(payload) {
  if (!API_BASE) throw new Error(ENQUIRY_UNAVAILABLE_MESSAGE);

  const body = new FormData();
  body.append("payload", JSON.stringify({ ...payload, timestamp: new Date().toISOString() }));

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new Error("You're offline. Your answers are still here; connect to the internet and press Send again.");
  }

  let response;
  try {
    response = await fetch(resolveApiUrl("/api/contact/enquiries", API_BASE, window.location.origin), { method: "POST", body });
  } catch {
    throw new Error("We could not reach our server. Check your internet connection and try again; your answers are still here.");
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(
      typeof data?.error === "string" && data.error.trim()
        ? data.error
        : "We could not send your submission. Please check your details and try again."
    );
  }
  return { referenceId: findReferenceId(data) };
}
