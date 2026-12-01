/* The live website address, used for canonical links, Open Graph tags,
   breadcrumbs and structured data. Set VITE_SITE_URL to override it (for
   example on a preview deployment); it defaults to the production domain. */
export const DEFAULT_SITE_URL = "https://projenius.in";

export const SITE_ORIGIN = (import.meta.env?.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");
