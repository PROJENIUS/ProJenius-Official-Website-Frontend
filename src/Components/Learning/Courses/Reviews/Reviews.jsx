import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";

import TypedPhrase from "../../../Common/TypedPhrase/TypedPhrase.jsx";
import SectionTitleLine from "../../../Common/SectionTitleLine/SectionTitleLine.jsx";
import { GOOGLE_REVIEWS_URL, fetchGoogleReviews, readCachedReviews } from "../../../About/Testimonials/googleReviews.js";
import { API, apiUrl } from "../courseApi.js";
import "./Reviews.css";

/* =============================================================================
   REVIEWS — section after the FAQ on the Courses page.
   Sliding card carousel (swipe, arrows, dots, slow autoplay that pauses on
   hover / focus / off screen / "reduce motion").
   Where the reviews come from, first that has any:
     1. Admin → Learner Reviews (published ones, in their Order)
     2. Published reviews saved on individual courses
     3. ProJenius's Google reviews, clearly labelled as Google reviews
   ============================================================================= */

const AUTOPLAY_MS = 5500;

const formatDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function Stars({ rating }) {
  return (
    <span className="pjcr__stars" aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={15} className={i < Math.round(rating) ? "is-on" : undefined} aria-hidden="true" />
      ))}
    </span>
  );
}

async function fetchLearnerReviews(signal) {
  if (!API) return [];
  const response = await fetch(apiUrl("/api/learner-reviews"), { signal });
  if (!response.ok) throw new Error("Reviews are unavailable.");
  const data = await response.json();
  return (data.items || []).map((r) => ({
    id: r.id,
    name: r.name,
    rating: r.rating,
    text: r.text,
    role: [r.role, r.course].filter(Boolean).join(" · "),
    date: r.reviewDate ? formatDate(r.reviewDate) : "",
  }));
}

/* One compact card: person first, then rating, then the review clamped to
   four lines with "Read more" when it is longer. */
function ReviewCard({ review }) {
  const [open, setOpen] = useState(false);
  const textRef = useRef(null);
  const [long, setLong] = useState(false);
  useEffect(() => {
    const el = textRef.current;
    if (!el) return undefined;
    const check = () => setLong(el.scrollHeight > el.clientHeight + 2);
    check();
    const resize = new ResizeObserver(check);
    resize.observe(el);
    return () => resize.disconnect();
  }, []);
  return (
    <article className="pjcr__review">
      <header className="pjcr__person">
        {review.photo
          ? <img src={review.photo} alt="" loading="lazy" referrerPolicy="no-referrer" />
          : <span className="pjcr__avatar" aria-hidden="true">{review.name.trim().charAt(0).toUpperCase()}</span>}
        <span className="pjcr__who">
          <strong>{review.name}</strong>
          {review.role && <small>{review.role}</small>}
        </span>
      </header>
      <div className="pjcr__meta">
        <Stars rating={review.rating} />
        <span>{review.source === "google" ? "Google review" : review.date}</span>
      </div>
      <p ref={textRef} className={`pjcr__text${open ? " is-open" : ""}`}>{review.text}</p>
      {(long || open) && (
        <button type="button" className="pjcr__more" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </article>
  );
}

export default function Reviews({ courses = [] }) {
  /* 1. Admin → Learner Reviews */
  const [learner, setLearner] = useState({ status: "loading", items: [] });
  useEffect(() => {
    const controller = new AbortController();
    fetchLearnerReviews(controller.signal)
      .then((items) => setLearner({ status: "ready", items }))
      .catch((error) => { if (error.name !== "AbortError") setLearner({ status: "ready", items: [] }); });
    return () => controller.abort();
  }, []);

  /* 2. Reviews saved on courses */
  const courseReviews = useMemo(() => courses.flatMap((course) =>
    (course.reviews || [])
      .filter((r) => r.published === true && r.testimonial)
      .map((r, i) => ({
        id: r._id || `${course._id}-${i}`,
        name: r.studentName,
        rating: r.rating,
        text: r.testimonial,
        date: formatDate(r.reviewDate),
        role: course.title,
        photo: r.photoUrl,
      }))), [courses]);

  const own = learner.items.length ? learner.items : courseReviews;
  const useOwn = own.length > 0;

  /* 3. Google reviews (only when there are none of our own) */
  const [google, setGoogle] = useState(readCachedReviews);
  useEffect(() => {
    if (useOwn || learner.status === "loading") return undefined;
    const controller = new AbortController();
    fetchGoogleReviews(controller.signal).then(setGoogle).catch(() => {});
    return () => controller.abort();
  }, [useOwn, learner.status]);

  const reviews = useOwn ? own : google.reviews.map((r) => ({ ...r, photo: r.profilePhotoUrl, source: "google" }));
  const average = useOwn
    ? Math.round((own.reduce((n, r) => n + r.rating, 0) / own.length) * 10) / 10
    : google.rating;
  const total = useOwn ? own.length : google.totalReviews;
  const averageText = Number.isFinite(Number(average)) ? Number(average).toFixed(1) : "";

  /* ---- Carousel ---- */
  const trackRef = useRef(null);
  const sectionRef = useRef(null);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const count = Math.max(1, Math.round(track.scrollWidth / track.clientWidth));
    setPages(count);
    setPage(Math.min(count - 1, Math.round(track.scrollLeft / track.clientWidth)));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(track);
    track.addEventListener("scroll", measure, { passive: true });
    return () => { resize.disconnect(); track.removeEventListener("scroll", measure); };
  }, [measure, reviews.length]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(section);
    return () => observer.disconnect();
  }, [reviews.length]);

  const goTo = useCallback((target) => {
    const track = trackRef.current;
    if (!track) return;
    const next = ((target % pages) + pages) % pages;
    track.scrollTo({ left: next * track.clientWidth, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [pages]);

  useEffect(() => {
    if (pages < 2 || paused || !onScreen || prefersReducedMotion()) return undefined;
    const timer = window.setTimeout(() => goTo(page + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [page, pages, paused, onScreen, goTo]);

  if (!reviews.length) return null;
  const few = reviews.length < 3;

  return (
    <section ref={sectionRef} id="course-reviews" className="pjcr" aria-labelledby="pjcr-title">
      <div className="pjds-container">
        <div className="pjcr__top">
          <header className="pjcr__head">
            <p className="pjds-eyebrow" data-reveal="up">{useOwn ? "Student Reviews" : "Reviews"}</p>
            <h2 id="pjcr-title" className="pjcr__title" data-reveal="up" data-reveal-delay="1">
              {useOwn ? "What Our " : "What People Say "}
              <TypedPhrase phrases={useOwn ? ["Students Say.", "Learners Say."] : ["About ProJenius.", "About Our Team."]} />
            </h2>
            <SectionTitleLine />
          </header>

          <div className="pjcr__summary" data-reveal="up" data-reveal-delay="2">
            <strong>{averageText}</strong>
            <span>
              <Stars rating={average} />
              <small>{useOwn ? `${total} ${total === 1 ? "review" : "reviews"} from our learners` : `${total} Google reviews`}</small>
            </span>
            {!useOwn && (
              <a href={google.url || GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
                Read on Google <ArrowUpRight size={16} aria-hidden="true" />
                <span className="pjcr__sr"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>

        <div
          className="pjcr__carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Reviews"
          onPointerEnter={(e) => { if (e.pointerType === "mouse") setPaused(true); }}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}
          onTouchStart={() => setPaused(true)}
        >
          <ul ref={trackRef} className={`pjcr__track${few ? " is-few" : ""}`}>
            {reviews.map((review, index) => (
              <li key={review.id} className="pjcr__card" aria-roledescription="slide" aria-label={`${index + 1} of ${reviews.length}`}>
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>

          {pages > 1 && (
            <div className="pjcr__nav">
              <button type="button" onClick={() => goTo(page - 1)} aria-label="Previous reviews"><ChevronLeft size={20} aria-hidden="true" /></button>
              <div className="pjcr__dots" role="group" aria-label="Choose reviews">
                {Array.from({ length: pages }, (_, i) => (
                  <button key={i} type="button" className={i === page ? "is-on" : undefined} aria-current={i === page ? "true" : undefined} aria-label={`Reviews page ${i + 1} of ${pages}`} onClick={() => goTo(i)} />
                ))}
              </div>
              <button type="button" onClick={() => goTo(page + 1)} aria-label="Next reviews"><ChevronRight size={20} aria-hidden="true" /></button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
