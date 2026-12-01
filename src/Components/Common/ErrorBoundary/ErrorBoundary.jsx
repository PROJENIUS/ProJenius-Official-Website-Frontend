import { Component } from "react";
import { useLocation } from "react-router-dom";
import { RefreshCw, WifiOff } from "lucide-react";
import "./ErrorBoundary.css";

/* =============================================================================
   ERROR BOUNDARY — no blank white page, ever.
   If a page cannot load or crashes, the visitor sees what happened, whose
   side it is on and what to do, with Try again / Home / Contact.
   - A page file that fails to download (offline, or a new deploy replaced
     the old files) is the usual cause: the first time, the page reloads
     itself once to fetch the new files.
   - Moving to another page clears the error (keyed by the address).
   ============================================================================= */

const RELOAD_FLAG = "pj-chunk-reload";
const isChunkError = (error) =>
  /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|ChunkLoadError|Loading chunk/i.test(String(error?.message || error));

class Boundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    if (!isChunkError(error) || !navigator.onLine) return;
    /* At most one automatic reload per 30 seconds, so it can never loop. */
    let recent = true;
    try {
      recent = Date.now() - Number(sessionStorage.getItem(RELOAD_FLAG) || 0) < 30_000;
      if (!recent) sessionStorage.setItem(RELOAD_FLAG, String(Date.now()));
    } catch { /* storage blocked: show the message instead */ }
    if (!recent) window.location.reload();
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    const offline = typeof navigator !== "undefined" && !navigator.onLine;
    const chunk = isChunkError(error);
    return (
      <main className="pj-crash">
        <section className="pj-crash__card" role="alert" aria-labelledby="pj-crash-title">
          <span className="pj-crash__icon" aria-hidden="true">{offline ? <WifiOff size={26} /> : <RefreshCw size={26} />}</span>
          <h1 id="pj-crash-title" className="pj-crash__title">
            {offline ? "You're offline." : chunk ? "This page couldn't load." : "Something went wrong on this page."}
          </h1>
          <p className="pj-crash__text">
            {offline
              ? "This page has not been saved on your device yet. Connect to the internet and try again; pages you have already opened still work."
              : chunk
                ? "Part of the page did not download, usually because of a weak connection or because we just updated the website. Reloading fixes it."
                : "This is a problem on our side, not something you did. Please try again; if it keeps happening, tell us and we will fix it."}
          </p>
          <div className="pj-crash__actions">
            <button type="button" className="pj-crash__btn" onClick={() => window.location.reload()}>Try again</button>
            <a className="pj-crash__btn pj-crash__btn--ghost" href="/">Go to Home</a>
            <a className="pj-crash__link" href="/contact">Contact us</a>
          </div>
        </section>
      </main>
    );
  }
}

export default function ErrorBoundary({ children }) {
  const { pathname } = useLocation();
  return <Boundary key={pathname}>{children}</Boundary>;
}
