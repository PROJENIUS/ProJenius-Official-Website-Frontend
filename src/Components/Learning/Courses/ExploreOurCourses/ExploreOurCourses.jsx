import useJsonLd from "../../../../hooks/useJsonLd.js";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams, Link } from "react-router-dom";
import "./ExploreOurCourses.css";

import CourseDetail from "../CourseDetail/CourseDetail.jsx";
import CoursesHero from "../CoursesHero/CoursesHero.jsx";
import ProjeniusCourses from "../ProjeniusCourses/ProjeniusCourses.jsx";
import { PRICE_RANGES } from "../ProjeniusCourses/catalogData.js";
import ServiceFaq from "../../../Common/Sections/ServiceFaq/ServiceFaq.jsx";
import { COURSE_FAQ } from "../CourseFaq/courseFaqData.jsx";
import Reviews from "../Reviews/Reviews.jsx";
import { api } from "../courseApi.js";

import { SITE_ORIGIN } from "../../../../utils/siteOrigin.js";
/* =============================================================================
   COURSES — /services/courses and /services/courses/:slug
   List page (backgrounds alternate navy / light):
     hero (search + tracks) → catalogue (filters, 8 per page) →
     FAQ (shared layout) → reviews (last, light)
   Detail page: CourseDetail.

   All published courses are loaded once (the API allows up to 100 per
   request) so search, filters, sorting and paging are instant. Only real
   courses from Admin -> Courses are shown: with none published the catalogue
   says so (with next steps); if the service cannot be reached it shows an
   error with Retry. An unknown course link shows "course not found".
   ============================================================================= */


const FILTER_KEYS = ["q", "track", "level", "price", "sort", "page"];

const searchText = (course) => [
  course.title, course.shortDescription, course.description, course.category,
  ...(course.skills || []), ...(course.tools || []),
  ...(course.curriculum || []).flatMap((m) => [m.title || m.module, ...(m.topics || []).map((t) => (typeof t === "string" ? t : t.title))]),
].filter(Boolean).join(" ").toLowerCase();

/* "You may also like": every other course; same track first, then the closest price. */
const relatedCourses = (all, current) => all
  .filter((c) => c.slug !== current.slug && c._id !== current._id)
  .map((c) => ({ c, score: (c.category === current.category ? 0 : 1e9) + Math.abs((c.priceMinor || 0) - (current.priceMinor || 0)) }))
  .sort((a, b) => a.score - b.score)
  .map(({ c }) => c);

const scrollToCatalog = () => {
  window.requestAnimationFrame(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("course-catalog")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });
};

export default function ExploreOurCourses() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [course, setCourse] = useState(null);
  const [loadedKey, setLoadedKey] = useState("");
  const [loadError, setLoadError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const requestKey = `${slug ? `slug:${slug}` : "list"}#${attempt}`;
  const loading = loadedKey !== requestKey;

  useEffect(() => {
    let active = true;
    let failed = false;
    /* The list is loaded on the detail page too, for "You may also like". */
    const list = api("/?page=1&limit=100").then((data) => data.items || []).catch(() => { failed = true; return []; });
    const detail = slug
      ? api(`/slug/${encodeURIComponent(slug)}`).then((data) => data.item).catch(() => null)
      : Promise.resolve(null);
    Promise.all([list, detail]).then(([items, item]) => {
      if (!active) return;
      setCourses(items);
      setLoadError(failed);
      if (slug) setCourse(item || items.find((c) => c.slug === slug) || null);
      setLoadedKey(requestKey);
    });
    return () => { active = false; };
  }, [slug, requestKey]);

  const courseMissing = Boolean(slug) && !loading && !course;
  useEffect(() => {
    if (!slug) return;
    if (course) document.title = `${course.title} | ProJenius`;
    else if (courseMissing) {
      document.title = "Course Not Found | ProJenius";
      document.querySelector('meta[name="robots"]')?.setAttribute("content", "noindex,follow");
    }
  }, [slug, course, courseMissing]);

  /* Course data for Google (course rich results). */
  useJsonLd(slug && course ? {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.shortDescription || course.description || course.title,
    url: `${SITE_ORIGIN}/services/courses/${course.slug}`,
    provider: { "@type": "Organization", name: "ProJenius Innovation Technology", sameAs: SITE_ORIGIN },
  } : null);

  /* "#course-catalog" links land on the catalogue once it has loaded */
  useEffect(() => {
    if (!slug && !loading && window.location.hash === "#course-catalog") scrollToCatalog();
  }, [slug, loading]);

  /* ---- Filters (kept in the URL) ---- */
  const filters = useMemo(() => Object.fromEntries(FILTER_KEYS.map((k) => [k, searchParams.get(k) || ""])), [searchParams]);
  const updateFilters = useCallback((patch) => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      Object.entries(patch).forEach(([k, v]) => { if (v) next.set(k, v); else next.delete(k); });
      return next;
    }, { replace: true, preventScrollReset: true });
  }, [setSearchParams]);
  const clearFilters = useCallback(() => updateFilters(Object.fromEntries(FILTER_KEYS.map((k) => [k, ""]))), [updateFilters]);

  const categories = useMemo(() => {
    const counts = new Map();
    courses.forEach((c) => { if (c.category) counts.set(c.category, (counts.get(c.category) || 0) + 1); });
    return [...counts].map(([name, count]) => ({ name, count }));
  }, [courses]);
  const levels = useMemo(() => [...new Set(courses.map((c) => c.level).filter(Boolean))], [courses]);

  const results = useMemo(() => {
    const words = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
    const range = PRICE_RANGES.find((r) => r.id === filters.price);
    const list = courses.filter((c) => {
      if (filters.track && c.category !== filters.track) return false;
      if (filters.level && c.level !== filters.level) return false;
      if (range?.test && !range.test(c.priceMinor || 0)) return false;
      if (words.length) {
        const text = searchText(c);
        if (!words.every((w) => text.includes(w))) return false;
      }
      return true;
    });
    const off = (c) => (c.listPriceMinor > c.priceMinor ? 1 - c.priceMinor / c.listPriceMinor : 0);
    if (filters.sort === "price-asc") list.sort((a, b) => a.priceMinor - b.priceMinor);
    if (filters.sort === "price-desc") list.sort((a, b) => b.priceMinor - a.priceMinor);
    if (filters.sort === "discount") list.sort((a, b) => off(b) - off(a));
    return list;
  }, [courses, filters]);

  if (slug) {
    if (courseMissing) {
      return (
        <section className="pjcc pjcc--missing" aria-labelledby="course-missing-title">
          <div className="pjds-container pjcc__empty">
            <h1 id="course-missing-title" className="pjcc__empty-title">
              {loadError ? "We couldn’t load this course." : "This course isn’t available."}
            </h1>
            <p>
              {loadError
                ? "The course service did not respond. Check your internet connection and try again."
                : "It may have ended or the link may be wrong. See the courses open now, or ask us about it."}
            </p>
            <div className="pjcc__empty-actions">
              {loadError && <button type="button" className="pjcc__clear pjcc__clear--solid" onClick={() => setAttempt((n) => n + 1)}>Try again</button>}
              <Link className="pjcc__clear pjcc__clear--solid" to="/services/courses">See all courses</Link>
              <Link className="pjcc__request" to="/contact?type=course#pj-contact-help">Ask about this course</Link>
            </div>
            {courses.length > 0 && (
              <div className="pjcc__open-list">
                <p className="pjcc__available-title">Courses open now</p>
                <ul>
                  {courses.slice(0, 6).map((c) => (
                    <li key={c._id || c.slug}><Link to={`/services/courses/${encodeURIComponent(c.slug)}`}>{c.title}</Link></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      );
    }
    if (loading) return <div className="explore-page"><div className="wrap"><p role="status">Loading course…</p></div></div>;
    return <CourseDetail key={course._id} course={course} related={relatedCourses(courses, course)} onBack={() => navigate("/services/courses")} />;
  }

  return (
    <>
      <CoursesHero
        query={filters.q}
        onQueryChange={(q) => updateFilters({ q, page: "" })}
        onSearch={scrollToCatalog}
      />
      <ProjeniusCourses
        loading={loading}
        error={loadError}
        onRetry={() => setAttempt((n) => n + 1)}
        courses={courses}
        results={results}
        filters={filters}
        categories={categories}
        levels={levels}
        onChange={updateFilters}
        onClear={clearFilters}
      />
      <ServiceFaq
        id="course-faq"
        items={COURSE_FAQ}
        askTo="/contact?type=course&from=courses-faq"
        lead="Not sure which course fits you, or have a doubt before you enroll? Ask us directly."
      />
      <Reviews courses={courses} />
    </>
  );
}
