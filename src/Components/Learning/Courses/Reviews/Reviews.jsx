import { useEffect, useMemo, useRef, useState } from "react";
import { Star } from "lucide-react";

import TypedPhrase from "../../../Common/TypedPhrase/TypedPhrase.jsx";
import SectionTitleLine from "../../../Common/SectionTitleLine/SectionTitleLine.jsx";
import { API, apiUrl } from "../courseApi.js";
import "./Reviews.css";

/* =============================================================================
   REVIEWS — section after the FAQ on the Courses page.
   Continuous carousel: the cards glide from right to left in an endless
   loop (pauses on hover, keyboard focus, an opened "Read more" and off
   screen; "reduce motion" or fewer than 4 reviews: still, centred cards).
   Course reviews only (no Google reviews: those cover internships and
   projects too). Where they come from, first that has any:
     1. Admin → Course Reviews (published ones, in their Order)
     2. Published reviews saved on individual courses
   With none published, the section is not shown.
   ============================================================================= */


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
function ReviewCard({ review, hidden = false }) {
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
          ? <img src={review.photo} alt="" loading="eager" referrerPolicy="no-referrer" />
          : <span className="pjcr__avatar" aria-hidden="true">{review.name.trim().charAt(0).toUpperCase()}</span>}
        <span className="pjcr__who">
          <strong>{review.name}</strong>
          {review.role && <small>{review.role}</small>}
        </span>
      </header>
      <div className="pjcr__meta">
        <Stars rating={review.rating} />
        <span>{review.date}</span>
      </div>
      <p ref={textRef} className={`pjcr__text${open ? " is-open" : ""}`}>{review.text}</p>
      {(long || open) && (
        <button type="button" className="pjcr__more" aria-expanded={open} tabIndex={hidden ? -1 : undefined} onClick={() => setOpen((v) => !v)}>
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

  const realReviews = learner.items.length ? learner.items : courseReviews;
  /* Local development only: fictional preview data when nothing real is
     published. The import sits inside an import.meta.env.DEV branch, which
     the production build removes, so the live site never contains it. */
  const [previewReviews, setPreviewReviews] = useState([]);
  const wantPreview = realReviews.length === 0 && learner.status === "ready";
  useEffect(() => {
    if (!import.meta.env.DEV || !wantPreview) return undefined;
    let active = true;
    import("./previewReviews.js").then((m) => { if (active) setPreviewReviews(m.PREVIEW_REVIEWS); });
    return () => { active = false; };
  }, [wantPreview]);
  const isPreview = wantPreview && previewReviews.length > 0;
  const reviews = isPreview ? previewReviews : realReviews;
  const average = reviews.length
    ? Math.round((reviews.reduce((n, r) => n + r.rating, 0) / reviews.length) * 10) / 10
    : 0;
  const total = reviews.length;
  const averageText = Number.isFinite(Number(average)) ? Number(average).toFixed(1) : "";

  /* ---- Continuous carousel: cards glide right to left in an endless loop ---- */
  const sectionRef = useRef(null);
  const [onScreen, setOnScreen] = useState(false);
  const [reduceMotion] = useState(prefersReducedMotion);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, [reviews.length]);

  if (!reviews.length) return null;
  const moving = reviews.length >= 4 && !reduceMotion;
  const summary = isPreview ? "Happy learners, happy learning" : `Happy learners, happy learning · ${total} ${total === 1 ? "review" : "reviews"}`;

  return (
    <section ref={sectionRef} id="course-reviews" className="pjcr" aria-labelledby="pjcr-title">
      <div className="pjds-container">
        <div className="pjcr__top">
          <header className="pjcr__head">
            <p className="pjds-eyebrow" data-reveal="up">Course Reviews</p>
            <h2 id="pjcr-title" className="pjcr__title" data-reveal="up" data-reveal-delay="1">
              {"What Our "}
              <TypedPhrase phrases={["Students Say.", "Learners Say."]} />
            </h2>
            <SectionTitleLine />
          </header>

          <div className="pjcr__summary" data-reveal="up" data-reveal-delay="2">
            <strong>{averageText}</strong>
            <span>
              <Stars rating={average} />
              <small>{summary}</small>
            </span>
          </div>
        </div>
      </div>

      {moving ? (
        <div className={`pjcr__marquee${onScreen ? "" : " is-paused"}`} role="region" aria-label="Course reviews, moving. Hover or focus to pause.">
          <ul className="pjcr__marquee-track" style={{ "--pjcr-duration": `${reviews.length * 6}s` }}>
            {[...reviews, ...reviews].map((review, index) => {
              const copy = index >= reviews.length;
              return (
                <li key={`${review.id}-${copy ? "b" : "a"}`} className="pjcr__card" aria-hidden={copy || undefined}>
                  <ReviewCard review={review} hidden={copy} />
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <div className="pjds-container">
          <ul className="pjcr__static" aria-label="Course reviews">
            {reviews.map((review) => (
              <li key={review.id} className="pjcr__card"><ReviewCard review={review} /></li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
