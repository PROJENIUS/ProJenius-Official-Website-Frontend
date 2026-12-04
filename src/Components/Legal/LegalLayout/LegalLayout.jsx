import "./LegalLayout.css";
import LegalSidebar from "../LegalSidebar/LegalSidebar.jsx";

/* contents: [{ id, number, heading }] for the "On this page" list. */
export default function LegalLayout({ title, lastUpdated, contents = [], children }) {
  return (
    <main className="pj-legal-layout">
      <div className="pj-legal-layout__inner">
        <LegalSidebar contents={contents} />
        <article
          className="pj-legal-layout__content"
          aria-labelledby="pj-legal-title"
        >
          <header className="pj-legal-layout__header">
            <p className="pj-legal-layout__eyebrow">ProJenius · Legal</p>
            <h1 id="pj-legal-title">{title}</h1>
            {lastUpdated && (
              <p className="pj-legal-layout__updated">
                <span aria-hidden="true">●</span> Last updated: {lastUpdated}
              </p>
            )}
          </header>
          {children}
        </article>
      </div>
    </main>
  );
}
