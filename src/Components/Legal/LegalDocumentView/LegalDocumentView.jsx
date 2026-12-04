import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LegalLayout from "../LegalLayout/LegalLayout.jsx";
import { renderLegalBody } from "../legalText.jsx";
import { openCookieSettings } from "../../Common/CookieNotice/cookieConsent.js";
import {
  fetchLegalDocument,
  formatLegalDate,
} from "../../../utils/legalDocuments.js";
import "./LegalDocumentView.css";
const DOCUMENT_TITLES = {
  terms: "Terms & Conditions",
  "privacy-policy": "Privacy Policy",
  "cookie-policy": "Cookie Policy",
  "course-terms": "Live Training Refund Policy",
};

function LegalMessage({ title, message, onRetry }) {
  return (
    <LegalLayout title={title}>
      <div className="pj-legal-document__message" role="alert">
        <p>{message}</p>
        <button type="button" onClick={onRetry}>
          Retry
        </button>
      </div>
    </LegalLayout>
  );
}

export default function LegalDocumentView({ documentKey }) {
  const [loaded, setLoaded] = useState(null);
  const [requestError, setRequestError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetchLegalDocument(documentKey, controller.signal)
      .then((document) => {
        setLoaded({ documentKey, attempt, document });
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setRequestError({ documentKey, attempt, message: error.message });
        }
      });

    return () => controller.abort();
  }, [documentKey, attempt]);

  const isCurrentLoad = loaded?.documentKey === documentKey
    && loaded?.attempt === attempt;
  const document = isCurrentLoad ? loaded.document : null;
  const matchingError = requestError?.documentKey === documentKey
    && requestError?.attempt === attempt;
  const error = matchingError ? requestError.message : "";
  const title = DOCUMENT_TITLES[documentKey] || "Legal document";

  if (error) {
    return (
      <LegalMessage
        title={title}
        message={error}
        onRetry={() => setAttempt((value) => value + 1)}
      />
    );
  }

  if (!document) {
    return (
      <LegalLayout title={title}>
        <p
          className="pj-legal-document__loading"
          role="status"
          aria-live="polite"
        >
          Loading current legal content…
        </p>
      </LegalLayout>
    );
  }

  const orderedSections = document.sections
    .slice()
    .sort((first, second) => first.order - second.order);

  const contents = orderedSections.map((section, index) => ({ id: `section-${index + 1}`, number: index + 1, heading: section.heading }));

  return (
    <LegalLayout
      title={document.title}
      lastUpdated={formatLegalDate(document.lastUpdated)}
      version={documentKey === "course-terms" ? document.version : ""}
      contents={contents}
    >
      <div className="pj-legal-document">
        {documentKey === "course-terms" && (
          <Link to="/services/courses" className="pj-legal-document__back">← Back to live training</Link>
        )}
        {document.isProvisional && (
          <p className="pj-legal-document__note" role="note">
            This is the initial copy. Its saved update date appears after an authorised ProJenius editor reviews and saves it.
          </p>
        )}
        {document.introduction && <div className="pj-legal-document__intro">{renderLegalBody(document.introduction, "intro")}</div>}
        {orderedSections.map((section, index) => (
          <section key={`${section.order}-${section.heading}`} id={`section-${index + 1}`} className="pj-legal-document__section" aria-labelledby={`section-${index + 1}-title`}>
            <h2 id={`section-${index + 1}-title`}>
              <span className="pj-legal-document__num" aria-hidden="true">{index + 1}</span>
              <span className="pjds-sr-only">{index + 1}. </span>
              {section.heading}
            </h2>
            {renderLegalBody(section.body, `s${index}`)}
          </section>
        ))}
        {documentKey === "course-terms" && (
          <p className="pj-legal-document__footnote">
            These terms are provided for customer information and are not legal advice. Applicable non-waivable consumer rights continue to apply.
          </p>
        )}
        {documentKey === "cookie-policy" && (
          <p>
            <button type="button" className="pj-cookie-settings-btn" onClick={openCookieSettings}>Cookie settings</button>
          </p>
        )}
      </div>
    </LegalLayout>
  );
}
