import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Check, ChevronLeft, ChevronRight, Clock, Expand, Link2, MessageCircle, Tag, UserRound, X } from "lucide-react";

import { PREVIEW_ARTICLES, TYPE_LABEL, articleHref, assetUrl, coverOf, formatDate, getJson, readMinutes } from "./newsApi.js";
import { ArticleBody, ArticleCard, Cover, TypeBadge } from "./NewsParts.jsx";
import { parseBody } from "./newsBody.js";
import { NewsEnquiry } from "./NewsList.jsx";
import ArticleMetadata from "./ArticleMetadata.jsx";

/* =============================================================================
   NEWS & INSIGHTS — ARTICLE
   header (navy: breadcrumb, type, title, summary, author, date, read time,
   share icons) → article (light, one column: cover, contents, body, gallery,
   videos, tags, "Share this article" bar) → Keep reading cards (navy)
   → enquiry (white).
   A thin cyan bar at the top shows reading progress.
   ============================================================================= */

function videoEmbed(video) {
  if (video.provider === "youtube") return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.videoId)}`;
  if (video.provider === "vimeo") return `https://player.vimeo.com/video/${encodeURIComponent(video.videoId)}`;
  return null;
}

function ReadingProgress({ targetRef }) {
  const barRef = useRef(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = targetRef.current;
      const bar = barRef.current;
      if (!el || !bar) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
      bar.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [targetRef]);
  return <div className="pjni-progress" aria-hidden="true"><span ref={barRef} /></div>;
}

/* Share links. compact: icons only (by the byline); otherwise icon + name (end of article). */
function ShareButtons({ item, compact = false }) {
  const [copied, setCopied] = useState(false);
  const [note, setNote] = useState("");
  const url = typeof window !== "undefined" ? `${window.location.origin}${articleHref(item)}` : "";
  const text = encodeURIComponent(item.title);
  const link = encodeURIComponent(url);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard blocked: nothing to do */ }
  };
  /* Instagram has no "share a link" web address. Phones open the share
     sheet (Instagram is listed there); elsewhere the link is copied and
     Instagram opens, ready to paste into a story, post or message. */
  const shareInstagram = async () => {
    if (typeof navigator.share === "function" && window.matchMedia?.("(pointer: coarse)").matches) {
      try { await navigator.share({ title: item.title, url }); return; } catch (error) { if (error?.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(url); } catch { /* clipboard blocked */ }
    setNote("Link copied. Paste it in Instagram.");
    window.setTimeout(() => setNote(""), 3500);
    window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
  };
  return (
    <div className={`pjni-share${compact ? " pjni-share--compact" : ""}`}>
      <div className="pjni-share__row">
        <button type="button" onClick={copy} aria-label={copied ? "Link copied" : "Copy link"}>
          {copied ? <Check size={17} /> : <Link2 size={17} />}
          {!compact && <span>{copied ? "Copied" : "Copy link"}</span>}
        </button>
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${link}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn (opens in a new tab)">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C21.6 8.65 22 11.3 22 14.5V21h-4v-5.8c0-1.38-.03-3.16-1.93-3.16-1.93 0-2.22 1.5-2.22 3.06V21H10V9Z" /></svg>
          {!compact && <span>LinkedIn</span>}
        </a>
        <button type="button" onClick={shareInstagram} aria-label="Share on Instagram">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
          {!compact && <span>Instagram</span>}
        </button>
        <a href={`https://wa.me/?text=${text}%20${link}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp (opens in a new tab)">
          <MessageCircle size={17} />
          {!compact && <span>WhatsApp</span>}
        </a>
      </div>
      {(note || (copied && compact)) && <p className="pjni-share__done" role="status">{note || "Link copied"}</p>}
    </div>
  );
}

/* Full-screen photo viewer: arrows, keyboard (← → Esc), swipe, thumbnails. */
function PhotoViewer({ photos, index, onIndex, onClose }) {
  const total = photos.length;
  const photo = photos[index];
  const next = useCallback(() => onIndex((index + 1) % total), [index, total, onIndex]);
  const prev = useCallback(() => onIndex((index - 1 + total) % total), [index, total, onIndex]);
  const touchX = useRef(null);
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKey); };
  }, [next, prev, onClose]);
  if (!photo) return null;
  return createPortal(
    <div className="pjni-viewer" role="dialog" aria-modal="true" aria-label={`Photo ${index + 1} of ${total}`} onClick={onClose}>
      <div className="pjni-viewer__top" onClick={(e) => e.stopPropagation()}>
        <span className="pjni-viewer__count">{index + 1} / {total}</span>
        <button type="button" className="pjni-viewer__btn" onClick={onClose} aria-label="Close photo viewer" autoFocus><X size={22} aria-hidden="true" /></button>
      </div>
      {total > 1 && <button type="button" className="pjni-viewer__btn pjni-viewer__prev" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous photo"><ChevronLeft size={26} aria-hidden="true" /></button>}
      <figure className="pjni-viewer__stage" onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { if (touchX.current === null) return; const d = e.changedTouches[0].clientX - touchX.current; touchX.current = null; if (Math.abs(d) > 50) (d < 0 ? next : prev)(); }}>
        <img key={photo.src} src={photo.src} alt={photo.alt} draggable="false" />
        {photo.alt && <figcaption>{photo.alt}</figcaption>}
      </figure>
      {total > 1 && <button type="button" className="pjni-viewer__btn pjni-viewer__next" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next photo"><ChevronRight size={26} aria-hidden="true" /></button>}
      {total > 1 && (
        <div className="pjni-viewer__thumbs" onClick={(e) => e.stopPropagation()}>
          {photos.map((p, i) => (
            <button key={p.src} type="button" className={i === index ? "is-on" : undefined} aria-label={`Show photo ${i + 1}`} aria-current={i === index ? "true" : undefined} onClick={() => onIndex(i)}>
              <img src={p.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>,
    document.body,
  );
}

export default function NewsArticle({ contentType, slug }) {
  const [state, setState] = useState({ key: "", item: null, status: "loading" });
  const [related, setRelated] = useState([]);
  const articleRef = useRef(null);
  const key = `${contentType}/${slug}`;

  useEffect(() => {
    let active = true;
    getJson(`/api/news/${contentType}/${encodeURIComponent(slug)}`)
      .then((body) => { if (active) setState({ key, item: body.item || null, status: body.item ? "ready" : "missing" }); })
      .catch((error) => {
        if (!active) return;
        const preview = PREVIEW_ARTICLES.find((a) => a.slug === slug);
        setState({ key, item: preview || null, status: preview ? "ready" : /not found/i.test(error.message) ? "missing" : "error" });
      });
    return () => { active = false; };
  }, [contentType, slug, key]);

  const item = state.key === key ? state.item : null;

  /* Related: same topic first, then the latest */
  useEffect(() => {
    if (!item) return undefined;
    let active = true;
    const notThis = (a) => !(a.slug === item.slug && a.contentType === item.contentType);
    const sameTopic = item.category ? getJson(`/api/news?limit=4&category=${encodeURIComponent(item.category)}`) : Promise.resolve({ items: [] });
    Promise.all([sameTopic.catch(() => ({ items: [] })), getJson("/api/news?limit=4").catch(() => ({ items: PREVIEW_ARTICLES }))])
      .then(([a, b]) => {
        if (!active) return;
        const seen = new Set();
        const list = [...(a.items || []), ...(b.items || [])].filter(notThis).filter((x) => {
          const k = `${x.contentType}/${x.slug}`;
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        });
        setRelated(list.slice(0, 3));
      });
    return () => { active = false; };
  }, [item]);

  const blocks = useMemo(() => parseBody(item?.body || item?.summary || ""), [item]);
  const headings = blocks.filter((b) => b.kind === "h2");
  const gallery = (item?.images || []).filter((img) => img.filename !== item?.thumbnailFilename);
  /* Cover first, then the gallery: one set for the photo viewer. */
  const photos = useMemo(() => {
    if (!item) return [];
    const list = [];
    if (coverOf(item)) list.push({ src: assetUrl(coverOf(item)), alt: item.images?.find((img) => img.filename === item.thumbnailFilename)?.alt || item.title });
    for (const img of gallery) list.push({ src: assetUrl(img.url || img.filename), alt: img.alt || "" });
    return list;
  }, [item, gallery]);
  const [viewing, setViewing] = useState(null);
  const closeViewer = useCallback(() => setViewing(null), []);
  const coverOffset = coverOf(item) ? 1 : 0;

  if (state.key !== key || state.status === "loading") {
    return (
      <section className="pjni-ahead" aria-busy="true">
        <div className="pjds-container pjni-ahead__inner"><div className="pjni-ahead__skeleton"><i /><i /><i /></div></div>
      </section>
    );
  }

  if (!item) {
    return (
      <>
        <section className="pjni-ahead" aria-labelledby="pjni-missing">
          <div className="pjds-container pjni-ahead__inner">
            <Link to="/news-insights" className="pjni-crumb-back"><ArrowLeft size={16} aria-hidden="true" /> All News &amp; Insights</Link>
            <h1 id="pjni-missing" className="pjni-ahead__title">
              {state.status === "missing" ? "This article could not be found" : "This article is not available right now"}
            </h1>
            <p className="pjni-ahead__summary">It may have been moved or unpublished. Browse our latest stories instead.</p>
            <Link to="/news-insights" className="pjni-btn pjni-btn--primary">Browse News &amp; Insights</Link>
          </div>
        </section>
        <NewsEnquiry />
      </>
    );
  }

  const rest = (
    <>
    {headings.length > 1 && (
      <nav className="pjni-toc pjni-toc--inline" aria-label="On this page">
        <p className="pjni-toc__label">On this page</p>
        <ol>
          {headings.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}
        </ol>
      </nav>
    )}

    <ArticleBody blocks={blocks} />

    {gallery.length > 0 && (
      <section className="pjni-gallery" aria-label="Gallery">
        <div className="pjni-gallery__head">
          <h2>Gallery</h2>
          <span>{gallery.length} {gallery.length === 1 ? "photo" : "photos"} · tap to view</span>
        </div>
        <div className="pjni-gallery__grid">
          {gallery.map((img, i) => (
            <button key={img.filename} type="button" className="pjni-zoom" onClick={() => setViewing(i + coverOffset)} aria-label={`Open photo ${i + 1} of ${gallery.length} full screen`}>
              <img src={assetUrl(img.url || img.filename)} alt={img.alt || ""} loading="lazy" />
              <span className="pjni-zoom__hint" aria-hidden="true"><Expand size={15} /></span>
            </button>
          ))}
        </div>
      </section>
    )}

    {item.videos?.length > 0 && (
      <section className="pjni-videos" aria-label="Videos">
        <h2>Watch</h2>
        {item.videos.map((video) => (
          <figure key={`${video.provider}-${video.videoId}`} className="pjni-video">
            <iframe src={videoEmbed(video)} title={video.title || item.title} loading="lazy" allowFullScreen />
            {video.title && <figcaption>{video.title}</figcaption>}
          </figure>
        ))}
      </section>
    )}

    {item.tags?.length > 0 && (
      <div className="pjni-tags">
        <Tag size={16} aria-hidden="true" />
        {item.tags.map((tag) => (
          <Link key={tag} to={`/news-insights?q=${encodeURIComponent(tag)}`}>{tag}</Link>
        ))}
      </div>
    )}

    <section className="pjni-article__end" aria-label="Share this article">
      <div className="pjni-article__end-text">
        <strong className="pjni-article__end-title">Share this article</strong>
        <p>Found it useful? Pass it on to your team, classmates or network.</p>
      </div>
      <ShareButtons item={item} />
    </section>
    <Link to="/news-insights" className="pjni-article__back"><ArrowLeft size={17} aria-hidden="true" /> Back to all News &amp; Insights</Link>
    </>
  );

  return (
    <>
      <ArticleMetadata item={item} />
      <ReadingProgress targetRef={articleRef} />

      {/* ================= HEADER ================= */}
      <section className="pjni-ahead" aria-labelledby="pjni-article-title">
        <div className="pjds-container pjni-ahead__inner pjni-ahead__inner--wide">
          <nav className="pjni-crumbs" aria-label="Breadcrumb">
            <Link to="/news-insights" className="pjni-crumb-back"><ArrowLeft size={16} aria-hidden="true" /> News &amp; Insights</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/news-insights?type=${item.contentType}`}>{TYPE_LABEL[item.contentType]}</Link>
            {item.category && (
              <>
                <span aria-hidden="true">/</span>
                <Link to={`/news-insights?topic=${encodeURIComponent(item.category)}`}>{item.category}</Link>
              </>
            )}
          </nav>
          <p className="pjni-ahead__type" data-reveal="up"><TypeBadge type={item.contentType} />{item.category && <span>{item.category}</span>}</p>
          <h1 id="pjni-article-title" className="pjni-ahead__title" data-reveal="up" data-reveal-delay="1">{item.title}</h1>
          <p className="pjni-ahead__summary" data-reveal="up" data-reveal-delay="2">{item.summary}</p>
          <div className="pjni-byline" data-reveal="up" data-reveal-delay="3">
            <span className="pjni-byline__avatar" aria-hidden="true"><UserRound size={20} /></span>
            <span className="pjni-byline__who">
              <strong>{item.author?.name || "ProJenius Team"}</strong>
              {item.author?.role && <small>{item.author.role}</small>}
            </span>
            <span className="pjni-byline__facts">
              <span><Calendar size={15} aria-hidden="true" /> <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time></span>
              <span><Clock size={15} aria-hidden="true" /> {readMinutes(item)} min read</span>
            </span>
            <ShareButtons item={item} compact />
          </div>
        </div>
      </section>

      {/* ================= ARTICLE ================= */}
      <section className="pjni-article" aria-label="Article">
        <div className="pjds-container pjni-article__grid" ref={articleRef}>
          <div className="pjni-article__main">
            {coverOf(item) && (
              <figure className="pjni-article__cover" data-reveal="up">
                {/* Fixed-size frame: the whole photo fits inside, and a blurred
                    copy fills the sides, so every cover takes the same space. */}
                <img className="pjni-article__cover-bg" src={assetUrl(coverOf(item))} alt="" aria-hidden="true" decoding="async" />
                <button type="button" className="pjni-zoom" onClick={() => setViewing(0)} aria-label="Open the cover photo full screen">
                  <Cover item={item} loading="eager" />
                  <span className="pjni-zoom__hint" aria-hidden="true"><Expand size={15} /> View full screen</span>
                </button>
              </figure>
            )}

            {rest}
          </div>
        </div>
      </section>

      {/* ================= RELATED ================= */}
      {related.length > 0 && (
        <section className="pjni-related pjni-related--all" aria-labelledby="pjni-related-title">
          <div className="pjds-container">
            <header className="pjni-related__head">
              <div>
                <p className="pjds-eyebrow pjds-eyebrow--on-dark">More to Read</p>
                <h2 id="pjni-related-title" className="pjni-related__title">Keep Reading</h2>
              </div>
              <Link to="/news-insights" className="pjni-related__all">View all</Link>
            </header>
            <div className={`pjni-grid${related.length === 1 ? " pjni-grid--single" : related.length === 2 ? " pjni-grid--two" : ""}`}>{related.map((a, i) => <ArticleCard key={a._id || a.slug} item={a} index={i} />)}</div>
          </div>
        </section>
      )}

      <NewsEnquiry />
      {viewing !== null && <PhotoViewer photos={photos} index={viewing} onIndex={setViewing} onClose={closeViewer} />}
    </>
  );
}
