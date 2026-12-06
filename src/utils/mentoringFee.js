import { useEffect, useState } from "react";
import { normalizeApiBase, resolveApiUrl } from "./apiUrl.js";

/* 1:1 mentoring call fee. The real amount is set in Admin → Career Guidance
   and charged by the server; every price on the website reads it from here,
   so the text always matches what Razorpay charges. */

export const DEFAULT_MENTORING_FEE_MINOR = 19900; // ₹199 until the server answers

const API_BASE = normalizeApiBase(import.meta.env.VITE_API_BASE_URL?.trim(), import.meta.env.DEV);

export const formatFee = (minor) =>
  `₹${(Number(minor) / 100).toLocaleString("en-IN", { maximumFractionDigits: Number(minor) % 100 ? 2 : 0 })}`;

/* One request per page load, shared by every component that asks. */
let pending = null;
let known = null;
function loadFee() {
  if (known !== null) return Promise.resolve(known);
  if (!API_BASE || typeof window === "undefined") return Promise.resolve(DEFAULT_MENTORING_FEE_MINOR);
  pending ||= fetch(resolveApiUrl("/api/guidance/config", API_BASE, window.location.origin), { cache: "no-store" })
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => {
      const fee = Number(data?.item?.feeMinor);
      known = Number.isSafeInteger(fee) && fee > 0 ? fee : DEFAULT_MENTORING_FEE_MINOR;
      return known;
    })
    .catch(() => { pending = null; return DEFAULT_MENTORING_FEE_MINOR; });
  return pending;
}

/* Returns { feeMinor, fee } where fee is the display text, e.g. "₹199". */
export function useMentoringFee() {
  const [feeMinor, setFeeMinor] = useState(known ?? DEFAULT_MENTORING_FEE_MINOR);
  useEffect(() => {
    let active = true;
    loadFee().then((value) => { if (active) setFeeMinor(value); });
    return () => { active = false; };
  }, []);
  return { feeMinor, fee: formatFee(feeMinor) };
}

/* Replaces a written price (for example "₹99") inside admin-editable text with the live fee. */
export const withLiveFee = (text, fee) => String(text || "").replace(/₹\s?\d[\d,]*(\.\d+)?/g, fee);
