import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import "./LegalSidebar.css";

const legalLinks = [
  { to: "/terms", label: "Terms & Conditions" },
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/cookie-policy", label: "Cookie Policy" },
  { to: "/services/courses/terms", label: "Live Training Refund Policy" },
];

/* "On this page": the open document's sections; the one being read is
   highlighted as the reader scrolls. */
const READ_LINE = 170; // px from the top: just below the navbar

function useCurrentSection(contents) {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    if (!contents.length) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      // The section being read is the last one whose heading has passed the read line.
      let active = "";
      for (const { id } of contents) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= READ_LINE) active = id;
      }
      setCurrent(active);
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (frame) window.cancelAnimationFrame(frame); };
  }, [contents]);
  return current;
}

export default function LegalSidebar({ contents = [] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const current = useCurrentSection(contents);
  const asideRef = useRef(null);

  /* Keep the highlighted section visible inside the menu (scrolls the menu
     box only, never the page). */
  useEffect(() => {
    const aside = asideRef.current;
    const link = current && aside?.querySelector(`a[href="#${current}"]`);
    if (!aside || !link || aside.scrollHeight <= aside.clientHeight) return;
    const top = link.offsetTop; // the sticky aside is the links' offset parent
    if (top < aside.scrollTop + 40 || top > aside.scrollTop + aside.clientHeight - 60) {
      aside.scrollTo({ top: Math.max(0, top - aside.clientHeight / 2), behavior: "smooth" });
    }
  }, [current]);

  const jump = (event, id) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <aside ref={asideRef} className="pj-legal-sidebar" aria-label="Legal pages">
      <h2 className="pj-legal-sidebar__heading">Terms &amp; Policies</h2>
      <button
        className="pj-legal-sidebar__toggle"
        type="button"
        aria-expanded={mobileOpen}
        aria-controls="pj-legal-navigation"
        onClick={() => setMobileOpen((open) => !open)}
      >
        <span>Choose a legal page</span>
        <span aria-hidden="true">{mobileOpen ? "−" : "+"}</span>
      </button>
      <nav
        id="pj-legal-navigation"
        className={`pj-legal-sidebar__navigation${mobileOpen ? " is-open" : ""}`}
        aria-label="Terms and privacy navigation"
      >
        {legalLinks.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) => (
              `pj-legal-sidebar__link${isActive ? " is-active" : ""}`
            )}
            onClick={() => setMobileOpen(false)}
          >
            {label}
          </NavLink>
        ))}
      </nav>
      {contents.length > 1 && (
        <nav className="pj-legal-sidebar__contents" aria-label="On this page">
          <p className="pj-legal-sidebar__contents-title">On this page</p>
          <ol>
            {contents.map(({ id, number, heading }) => (
              <li key={id}>
                <a href={`#${id}`} className={current === id ? "is-current" : undefined} aria-current={current === id ? "location" : undefined} onClick={(event) => jump(event, id)}>
                  <span className="pj-legal-sidebar__contents-num">{number}</span>
                  <span>{heading}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </aside>
  );
}
