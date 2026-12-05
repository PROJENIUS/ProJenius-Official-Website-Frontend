import { normalizeApiBase, resolveApiUrl } from "../../../utils/apiUrl.js";
import newsImg from "../../../assets/HomePage/HighlightsAndUpdates/HighlightsAndUpdates_1.webp";
import coursesImg from "../../../assets/HomePage/HighlightsAndUpdates/HighlightsAndUpdates_2.webp";
import workshopsImg from "../../../assets/HomePage/HighlightsAndUpdates/HighlightsAndUpdates_3.webp";
import startupImg from "../../../assets/HomePage/HighlightsAndUpdates/HighlightsAndUpdates_4.webp";

/* =============================================================================
   HOME UPDATES DATA
   ============================================================================= */

const API = normalizeApiBase(import.meta.env.VITE_API_BASE_URL?.trim(), import.meta.env.DEV);

export const HOME_UPDATES_LIMIT = 10;

const apiUrl = (path) => resolveApiUrl(path, API, window.location.origin);

function assetUrl(reference) {
  const value = String(reference || "");
  const path = /^https?:\/\//i.test(value) || value.startsWith("/")
    ? value
    : `/api/news/assets/${encodeURIComponent(value)}`;
  return apiUrl(path);
}

function normalizeItem(item) {
  const imageReference = item.thumbnailUrl || item.thumbnailFilename;
  const imageAlt = item.images?.find((image) => image.filename === item.thumbnailFilename)?.alt || "";

  return {
    id: `${item.contentType}-${item._id || item.slug}`,
    title: item.title,
    summary: item.summary || "",
    category: item.category || (item.contentType === "blog" ? "Insight" : "News"),
    ctaLabel: typeof item.ctaLabel === "string" ? item.ctaLabel.trim().slice(0, 22) : "",
    publishedAt: item.publishedAt || null,
    href: `/news-insights/${item.contentType}/${encodeURIComponent(item.slug)}`,
    image: imageReference ? assetUrl(imageReference) : "",
    imageAlt,
    /* Article covers are often posters with text: the open card shows them whole. */
    fullImage: Boolean(imageReference),
  };
}

const usable = (item) => item?.title && item?.slug && ["news", "blog"].includes(item.contentType);

/* The home row in the order the admin chose (Admin › News & Insights ›
   "What visitors see now"). Returns { articles, layout }: layout lists
   "article:<id>" and "builtin:<card id>" keys; null means "newest
   articles, then the built-in cards" (older backends). */
export async function fetchHomeUpdates(signal) {
  const response = await fetch(apiUrl("/api/home-highlights"), { signal, headers: { Accept: "application/json" } });
  const body = await response.json().catch(() => null);
  if (response.ok && body && Array.isArray(body.items) && Array.isArray(body.layout)) {
    const articles = body.items.filter(usable).map((item) => ({ ...normalizeItem(item), key: item.key || `article:${item._id}` }));
    return { articles, layout: body.layout };
  }
  if (signal?.aborted) throw new Error("Updates are unavailable.");
  return { articles: await fetchNewestUpdates(signal), layout: null };
}

async function fetchNewestUpdates(signal) {
  const query = new URLSearchParams({ page: "1", limit: String(HOME_UPDATES_LIMIT) });
  const response = await fetch(`${apiUrl("/api/news")}?${query}`, {
    signal,
    headers: { Accept: "application/json" },
  });
  const body = await response.json().catch(() => null);

  if (!response.ok || !body || !Array.isArray(body.items)) {
    throw new Error("Updates are unavailable.");
  }

  return body.items
    .filter(usable)
    .slice(0, HOME_UPDATES_LIMIT)
    .map((item) => ({ ...normalizeItem(item), key: `article:${item._id}` }));
}

/* Cards in display order. Built-in cards keep their own photos; an article
   without a cover borrows one. Anything the layout misses is added at the end. */
export function arrangeHomeCards(articles, layout, builtIns) {
  const prepared = articles.map((article, i) => ({
    ...article,
    image: article.image || builtIns[i % builtIns.length].image,
    cta: article.ctaLabel || "Read Update",
  }));
  if (!Array.isArray(layout)) return [...prepared, ...builtIns];
  const byKey = new Map([
    ...prepared.map((article) => [article.key, article]),
    ...builtIns.map((card) => [`builtin:${card.id}`, card]),
  ]);
  const ordered = layout.map((key) => byKey.get(key)).filter(Boolean);
  const placed = new Set(ordered);
  return [...ordered, ...[...prepared, ...builtIns].filter((card) => !placed.has(card))];
}

export function formatUpdateDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

/* -----------------------------------------------------------------------------
   EXPLORE ITEMS — Shown with rich photography in the expanding cards UI
   ----------------------------------------------------------------------------- */
export const EXPLORE_FALLBACK = [
  {
    id: "explore-news",
    title: "Company Milestones & Innovation Updates",
    summary:
      "Follow ProJenius news, technology perspectives, and ecosystem keynote stories as they happen.",
    href: "/news-insights",
    cta: "Visit News & Insights",
    icon: "milestones",
    category: "Milestones",
    headline: "at ProJenius",
    image: newsImg,
    imageAlt: "ProJenius leadership at technology summit",
  },
  {
    id: "explore-courses",
    title: "Industry Technology Courses",
    summary: "Hands-on engineering curriculum in AI, Full-Stack, IoT, and embedded firmware.",
    href: "/services/courses#course-catalog",
    cta: "Explore Courses",
    icon: "courses",
    category: "Learning",
    headline: "in Our Courses",
    image: coursesImg,
    imageAlt: "Students learning engineering in classroom",
  },
  {
    id: "explore-workshops",
    title: "Institutional Workshops",
    summary: "Hands-on technology immersion workshops designed for universities and engineering campuses.",
    href: "/workshop",
    cta: "Explore Workshops",
    icon: "workshops",
    category: "Workshops",
    headline: "in Our Workshops",
    image: workshopsImg,
    imageAlt: "Students working together in technical workshop",
  },
  {
    id: "explore-startup",
    title: "Startup & Venture Support",
    summary: "From 0 to 1 MVP execution, rapid prototyping, and investment readiness for visionary founders.",
    href: "/startup-and-innovation",
    cta: "Explore Venture Hub",
    icon: "startup",
    category: "Innovation",
    headline: "in Startup Support",
    image: startupImg,
    imageAlt: "Team receiving technology recognition on stage",
  },
];
