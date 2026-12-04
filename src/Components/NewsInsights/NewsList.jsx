import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, BookOpen, Mail, MessageCircle, Newspaper, Search, X } from "lucide-react";

import TypedPhrase from "../Common/TypedPhrase/TypedPhrase.jsx";
import usePageHero from "../../pageHeroes/usePageHero.js";
import { HERO_DEFAULTS } from "../../pageHeroes/heroDefaults.js";
import SectionTitleLine from "../Common/SectionTitleLine/SectionTitleLine.jsx";
import { whatsappHref } from "../../utils/whatsapp.js";
import { PREVIEW_ARTICLES, TYPE_LABEL, articleHref, formatDate, getJson } from "./newsApi.js";
import { ArticleCard, CardSkeleton, Cover, TypeBadge } from "./NewsParts.jsx";

/* =============================================================================
   NEWS & INSIGHTS — LIST
   hero (navy: heading, search, latest story) → all articles (light: type
   tabs, topic chips, search, card grid, Load more) → enquiry card (white).
   Filters live in the URL (?type=&topic=&q=) so a filtered view can be shared.
   ============================================================================= */

const PAGE_SIZE = 9;
const TABS = [
  { id: "", label: "All", Icon: null },
  { id: "news", label: "News", Icon: Newspaper },
  { id: "blog", label: "Insights", Icon: BookOpen },
];

const scrollToList = () => {
  window.requestAnimationFrame(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("news-list")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });
};

/* Same filters on the preview articles (development only). */
/* Edit distance between two words (for "Did you mean …?"). */
function distance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0]; row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const keep = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = keep;
    }
  }
  return row[b.length];
}

/* The topic closest to what was typed, if it is only a small typo away. */
function closestWord(query, words) {
  const typed = String(query || "").trim().toLowerCase();
  if (typed.length < 3) return "";
  let best = "", bestScore = Infinity;
  for (const word of words) {
    const score = distance(typed, String(word).toLowerCase());
    if (score < bestScore) { best = word; bestScore = score; }
  }
  return bestScore > 0 && bestScore <= Math.max(1, Math.floor(typed.length / 4)) ? best : "";
}

function filterPreview({ type, topic, q }) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  return PREVIEW_ARTICLES.filter((a) =>
    (!type || a.contentType === type) &&
    (!topic || a.category === topic) &&
    words.every((w) => `${a.title} ${a.summary} ${a.category || ""} ${(a.tags || []).join(" ")}`.toLowerCase().includes(w)));
}

export default function NewsList() {
  const [params, setParams] = useSearchParams();
  const type = params.get("type") || "";
  const topic = params.get("topic") || "";
  const q = params.get("q") || "";
  const filterKey = `${type}|${topic}|${q}`;

  const [searchText, setSearchText] = useState(q);
  const hero = usePageHero("news-insights", HERO_DEFAULTS["news-insights"]);
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState(undefined);
  const [state, setState] = useState({ key: "", items: [], page: 1, pages: 1, total: 0, status: "loading" });
  const [page, setPage] = useState(1);
  const [attempt, setAttempt] = useState(0); // bumped by "Try again"

  const setFilter = (patch) => {
    setParams((current) => {
      const next = new URLSearchParams(current);
      Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
      return next;
    }, { replace: true, preventScrollReset: true });
    setPage(1);
  };

  /* Topics */
  useEffect(() => {
    let active = true;
    getJson("/api/news/categories")
      .then((body) => { if (active) setCategories(body.items || []); })
      .catch(() => { if (active) setCategories([...new Set(PREVIEW_ARTICLES.map((a) => a.category).filter(Boolean))]); });
    return () => { active = false; };
  }, []);

  /* Latest story for the hero */
  useEffect(() => {
    let active = true;
    getJson("/api/news?limit=1")
      .then((body) => { if (active) setFeatured(body.items?.[0] || null); })
      .catch(() => { if (active) setFeatured(PREVIEW_ARTICLES[0] || null); });
    return () => { active = false; };
  }, []);

  /* Article list (page 1 replaces, later pages append) */
  useEffect(() => {
    let active = true;
    const query = new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE), ...(topic ? { category: topic } : {}), ...(q ? { search: q } : {}) });
    getJson(`/api/news${type ? `/${type}` : ""}?${query}`)
      .then((body) => {
        if (!active) return;
        setState((prev) => ({
          key: filterKey,
          items: page > 1 && prev.key === filterKey ? [...prev.items, ...(body.items || [])] : body.items || [],
          page,
          pages: body.pagination?.pages || 1,
          total: body.pagination?.total || 0,
          status: "ready",
        }));
      })
      .catch(() => {
        if (!active) return;
        const items = filterPreview({ type, topic, q });
        setState({ key: filterKey, items, page: 1, pages: 1, total: items.length, status: PREVIEW_ARTICLES.length ? "ready" : "error" });
      });
    return () => { active = false; };
  }, [type, topic, q, page, filterKey, attempt]);

  const loading = state.key !== filterKey || (state.status === "loading");
  // A likely typo fix for the search word, taken from the real topic names.
  const suggestion = useMemo(() => closestWord(q, categories), [q, categories]);
  const filtered = Boolean(type || topic || q);
  /* Every article is listed under "All", including the latest one shown in the hero. */
  const items = state.items;

  const submitSearch = (event) => {
    event.preventDefault();
    setFilter({ q: searchText.trim() });
    scrollToList();
  };
  const clearAll = () => { setSearchText(""); setFilter({ type: "", topic: "", q: "" }); };

  return (
    <>
      {/* ================= HERO (text: Admin → Page Heroes → News & Insights) ================= */}
      <section className="pjni-hero" aria-labelledby="pjni-title">
        <div className="pjds-container pjni-hero__grid">
          <div className="pjni-hero__copy">
            <p className="pjds-eyebrow pjds-eyebrow--on-dark" data-reveal="up">{hero.eyebrow}</p>
            <h1 id="pjni-title" className="pjni-hero__title" data-reveal="up" data-reveal-delay="1">
              {hero.title}{" "}
              <TypedPhrase tone="dark" phrases={hero.phrases} />
            </h1>
            <SectionTitleLine />
            <p className="pjni-hero__lead" data-reveal="up" data-reveal-delay="2">
              {hero.lead}
            </p>
            <form className="pjni-search pjni-search--hero" role="search" onSubmit={submitSearch} data-reveal="up" data-reveal-delay="3">
              <Search size={19} aria-hidden="true" />
              <label htmlFor="pjni-hero-q" className="pjds-sr-only">Search articles</label>
              <input id="pjni-hero-q" type="search" placeholder="Search news and insights" value={searchText} onChange={(e) => setSearchText(e.target.value)} maxLength={100} />
              <button type="submit">Search</button>
            </form>
          </div>

          <div className="pjni-hero__feature" data-reveal="up" data-reveal-delay="2">
            {featured === undefined ? (
              <div className="pjni-feature pjni-feature--skeleton" aria-hidden="true"><div /><i /><i /></div>
            ) : featured ? (
              <Link to={articleHref(featured)} className="pjni-feature">
                <div className="pjni-feature__media">
                  <Cover item={featured} loading="eager" />
                  <span className="pjni-feature__flag">Latest</span>
                </div>
                <div className="pjni-feature__body">
                  <p className="pjni-feature__meta">
                    <TypeBadge type={featured.contentType} />
                    <time dateTime={featured.publishedAt}>{formatDate(featured.publishedAt)}</time>
                  </p>
                  <h2 className="pjni-feature__title">{featured.title}</h2>
                  <p className="pjni-feature__summary">{featured.summary}</p>
                  <span className="pjni-feature__more">Read the {featured.contentType === "news" ? "story" : "article"} <ArrowRight size={16} aria-hidden="true" /></span>
                </div>
              </Link>
            ) : (
              <div className="pjni-feature pjni-feature--empty">
                <img src="/ProJenius_Logo.svg" alt="" width="56" height="56" />
                <p>Our first stories are on the way.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= ALL ARTICLES ================= */}
      <section id="news-list" className="pjni-list" aria-labelledby="pjni-list-title">
        <div className="pjds-container">
          <header className="pjni-list__head">
            <div className="pjni-list__head-main">
              <p className="pjds-eyebrow" data-reveal="up">Latest</p>
              <h2 id="pjni-list-title" className="pjni-list__title" data-reveal="up" data-reveal-delay="1">
                Browse All <TypedPhrase phrases={["Articles.", "Updates.", "Stories."]} />
              </h2>
              <SectionTitleLine />
            </div>
            <div className="pjni-list__intro" data-reveal="up" data-reveal-delay="2">
              <p>Workshops, events, project updates and practical insights from the ProJenius team.</p>
              <p className="pjni-list__how">Pick <strong>News</strong> or <strong>Insights</strong>, choose a topic, or search by title, category or tag.</p>
            </div>
          </header>

          <div className="pjni-toolbar" data-reveal="up" data-reveal-delay="2">
            <div className="pjni-tabs" role="group" aria-label="Article type">
              {TABS.map(({ id, label, Icon }) => (
                <button key={label} type="button" className={type === id ? "is-on" : undefined} aria-pressed={type === id} onClick={() => setFilter({ type: id })}>
                  {Icon && <Icon size={15} aria-hidden="true" />} {label}
                </button>
              ))}
            </div>
            <form className="pjni-search" role="search" onSubmit={submitSearch}>
              <Search size={17} aria-hidden="true" />
              <label htmlFor="pjni-q" className="pjds-sr-only">Search articles</label>
              <input id="pjni-q" type="search" list="pjni-q-categories" placeholder="Search by title, category or tag" value={searchText} onChange={(e) => setSearchText(e.target.value)} maxLength={100} />
              <datalist id="pjni-q-categories">{categories.map((cat) => <option key={cat} value={cat} />)}</datalist>
              {searchText && (
                <button type="button" className="pjni-search__clear" aria-label="Clear search" onClick={() => { setSearchText(""); setFilter({ q: "" }); }}>
                  <X size={15} />
                </button>
              )}
            </form>
          </div>

          {categories.length > 0 && (
            <div className="pjni-topics" role="group" aria-label="Topics">
              <button type="button" className={!topic ? "is-on" : undefined} aria-pressed={!topic} onClick={() => setFilter({ topic: "" })}>All topics</button>
              {categories.map((cat) => (
                <button key={cat} type="button" className={topic === cat ? "is-on" : undefined} aria-pressed={topic === cat} onClick={() => setFilter({ topic: topic === cat ? "" : cat })}>
                  {cat}
                </button>
              ))}
            </div>
          )}

          <div className="pjni-summary" aria-live="polite">
            {!loading && state.status === "ready" && filtered && (
              <p>
                {state.total} {state.total === 1 ? "article" : "articles"}
                {type && <> in <strong>{TYPE_LABEL[type]}</strong></>}
                {topic && <> on <strong>{topic}</strong></>}
                {q && <> for “<strong>{q}</strong>”</>}
              </p>
            )}
            {filtered && <button type="button" className="pjni-clear" onClick={clearAll}><X size={14} aria-hidden="true" /> Clear filters</button>}
          </div>

          {loading ? (
            <div className="pjni-grid">{Array.from({ length: 6 }, (_, i) => <CardSkeleton key={i} />)}</div>
          ) : state.status === "error" ? (
            <div className="pjni-empty">
              <Newspaper size={40} strokeWidth={1.5} aria-hidden="true" />
              <h3>We couldn't load the articles</h3>
              <p>
                {typeof navigator !== "undefined" && navigator.onLine === false
                  ? "You seem to be offline. Check your internet connection, then try again."
                  : "This is a problem on our side, not yours. Please try again in a minute."}
              </p>
              <button type="button" className="pjni-btn pjni-btn--primary" onClick={() => { setState((prev) => ({ ...prev, status: "loading" })); setAttempt((n) => n + 1); }}>Try again</button>
            </div>
          ) : items.length ? (
            <div className={`pjni-grid${items.length === 1 ? " pjni-grid--single" : ""}`}>{items.map((item, i) => <ArticleCard key={item._id || item.slug} item={item} index={i} />)}</div>
          ) : (
            <div className="pjni-empty">
              <Search size={40} strokeWidth={1.5} aria-hidden="true" />
              <h3>{filtered ? (q ? `No articles found for “${q}”` : "No articles match this filter") : "More stories are coming soon"}</h3>
              {q && suggestion ? (
                <p>Did you mean <button type="button" className="pjni-suggest" onClick={() => { setSearchText(suggestion); setFilter({ q: suggestion }); }}>{suggestion}</button>?</p>
              ) : (
                <p>{filtered ? "Check the spelling, try a shorter word, or pick a topic below." : "Follow us to hear when we publish next."}</p>
              )}
              {filtered && categories.length > 0 && (
                <p className="pjni-try">Try:{" "}
                  {categories.slice(0, 4).map((cat) => (
                    <button key={cat} type="button" className="pjni-suggest" onClick={() => { setSearchText(""); setFilter({ q: "", topic: cat }); }}>{cat}</button>
                  ))}
                </p>
              )}
              {filtered && <button type="button" className="pjni-btn pjni-btn--primary" onClick={clearAll}>Clear filters</button>}
            </div>
          )}

          {!loading && state.page < state.pages && (
            <div className="pjni-more">
              <button type="button" className="pjni-btn pjni-btn--ghost" onClick={() => setPage((p) => p + 1)}>
                Load more articles
              </button>
            </div>
          )}
        </div>
      </section>

      <NewsEnquiry />
    </>
  );
}

/* ================= ENQUIRY CARD (also used on article pages) ================= */
export function NewsEnquiry() {
  return (
    <section className="pjni-enquiry" aria-labelledby="pjni-enquiry-title">
      <div className="pjds-container">
        <div className="pjni-enquiry__card" data-reveal="up">
          <div>
            <p className="pjni-enquiry__eyebrow">Media &amp; partnerships</p>
            <h2 id="pjni-enquiry-title" className="pjni-enquiry__title">Have a story, event or partnership idea?</h2>
            <p className="pjni-enquiry__meta">Talk to the ProJenius team about media, collaborations or featuring your work.</p>
          </div>
          <div className="pjni-enquiry__actions">
            <Link className="pjni-btn pjni-btn--primary" to="/contact?type=general&from=news-insights">
              <Mail size={17} aria-hidden="true" /> Contact Us
            </Link>
            <a className="pjni-btn pjni-btn--ghost-dark" href={whatsappHref("Hi ProJenius, I'd like to talk about a story or partnership.")} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} aria-hidden="true" /> WhatsApp
              <span className="pjds-sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
