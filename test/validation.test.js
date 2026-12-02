import test from "node:test";
import assert from "node:assert/strict";

import * as site from "../src/utils/validation.js";
// The backend lives in a sibling folder on the team's machines; skip the
// comparison when it is not there (e.g. a checkout of the website alone).
const api = await import("../../projenius-backend/src/shared/utilities/contactRules.js").catch(() => null);

/* Same inputs through the website rules and the backend rules: they must
   always agree, so the form never sends something the backend refuses (or
   blocks something the backend would accept). */
const PHONES = ["9876543210", "+91 98765 43210", "98765432101", "09876543210", "919876543210", "987654321", "5876543210", "+14155550123", "+1", "1234567", ""];
const NAMES = ["Karthick", "Harshini M", "கார்த்திக்", "O'Neil", "A", "test@harshini", "Ravi123", "---", "a".repeat(61)];
const EMAILS = ["someone@example.com", "a.b+c@mail.co.in", "someone@", "a@b", "x@y.c", "some one@example.com"];

test("website and backend rules agree", { skip: !api && "backend folder not present" }, () => {
  for (const v of PHONES) assert.equal(site.isValidPhone(v), api.isValidPhone(v), `phone ${v}`);
  for (const v of NAMES) assert.equal(site.isValidName(v), api.isValidName(v), `name ${v}`);
  for (const v of EMAILS) assert.equal(site.isValidEmail(v), api.isValidEmail(v), `email ${v}`);
});

test("11- and 12-digit phone numbers are refused", () => {
  for (const v of ["98765432101", "09876543210", "919876543210", "+9198765432101"]) assert.equal(site.isValidPhone(v), false, v);
  assert.equal(site.isValidPhone("98765 43210"), true);
});
