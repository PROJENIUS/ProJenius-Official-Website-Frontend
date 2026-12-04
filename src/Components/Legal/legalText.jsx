import { Link } from "react-router-dom";
import "./legalText.css";

/* =============================================================================
   LEGAL TEXT — how admin-written legal text becomes the page
   (the admin editor's preview follows the same rules)
   - A blank line starts a new paragraph.
   - A paragraph whose lines all start with "• " (or "- ") is a bullet list.
   - **double stars** around words make them bold.
   - A paragraph that is one short numbered line ("3.1 Strictly Necessary
     Cookies") or "### Title" is a sub-heading.
   - "a. Label: text" (letters or i, ii, iii) shows the label in bold.
   - The email address and the names of the other legal pages become links.
   Everything is built as React elements from plain text: no HTML from the
   admin is ever put on the page.
   ============================================================================= */

const LINKS = [
  ["teamprojenius@gmail.com", (key, text) => <a key={key} href="mailto:teamprojenius@gmail.com">{text}</a>],
  ["Privacy Policy", (key, text) => <Link key={key} to="/privacy-policy">{text}</Link>],
  ["Cookie Policy", (key, text) => <Link key={key} to="/cookie-policy">{text}</Link>],
  ["Live Training Refund Policy", (key, text) => <Link key={key} to="/services/courses/terms">{text}</Link>],
  ["live-training terms page", (key, text) => <Link key={key} to="/services/courses/terms">{text}</Link>],
  ["Contact page", (key, text) => <Link key={key} to="/contact">{text}</Link>],
];
const LINK_PATTERN = new RegExp(`(${LINKS.map(([text]) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");

function withLinks(text, keyPrefix) {
  return String(text).split(LINK_PATTERN).map((part, index) => {
    const link = LINKS.find(([word]) => word === part);
    return link ? link[1](`${keyPrefix}-l${index}`, part) : part;
  });
}

/* **bold** → <strong>. An unclosed "**" is left as typed. */
export function renderInline(text, keyPrefix = "t") {
  const pieces = String(text || "").split(/(\*\*[^*\n]+?\*\*)/g);
  return pieces.flatMap((piece, index) => (
    /^\*\*[^*\n]+\*\*$/.test(piece)
      ? [<strong key={`${keyPrefix}-b${index}`}>{withLinks(piece.slice(2, -2), `${keyPrefix}-b${index}`)}</strong>]
      : withLinks(piece, `${keyPrefix}-${index}`)
  ));
}

const BULLET = /^(?:•|-)\s+/;
/* Sub-heading: a paragraph that is one short numbered line ("3.1 Title",
   no full stop at the end), or "### Title". */
const SUBHEADING = /^(\d+(?:\.\d+)+)\.?\s+(.{2,140}?[^.])$/;
const HASH_HEADING = /^#{2,4}\s+()(.{2,140})$/;
/* Lettered point: "a. Label: text" / "(ii) Label: text" (label up to 80 characters). */
const LETTERED = /^(\(?(?:[a-z]|[ivx]{1,4})[.)])\s+([^:*]{2,80}):\s+([\s\S]+)$/;

export function renderLegalBody(text, keyPrefix = "p") {
  return String(text || "")
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, index) => {
      const key = `${keyPrefix}-${index}`;
      const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
      const sub = lines.length === 1 && (lines[0].match(SUBHEADING) || lines[0].match(HASH_HEADING));
      if (sub) {
        return (
          <h3 key={key} className="pj-legal-subhead">
            {sub[1] && <span className="pj-legal-subhead__num">{sub[1]}</span>}
            <span>{renderInline(sub[2], key)}</span>
          </h3>
        );
      }
      if (lines.every((line) => BULLET.test(line))) {
        return <ul key={key}>{lines.map((line, item) => <li key={item}>{renderInline(line.replace(BULLET, ""), `${key}-${item}`)}</li>)}</ul>;
      }
      const paragraph = lines.join(" ");
      // "a. Payment services: …" → the label "a. Payment services:" in bold.
      const lettered = paragraph.match(LETTERED);
      if (lettered) {
        return (
          <p key={key} className="pj-legal-lettered">
            <strong>{lettered[1]} {lettered[2]}:</strong> {renderInline(lettered[3], key)}
          </p>
        );
      }
      return <p key={key}>{renderInline(paragraph, key)}</p>;
    });
}
