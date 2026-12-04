import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";
import { buildSiteLinks, buildSitemap, ROUTE_TITLES, SITE_PAGES, SITE_SECTIONS, ROUTE_DESCRIPTIONS } from "../src/siteLinks.js";

const SRC = new URL("../src/", import.meta.url);
// Same rule the backend uses for admin button links.
const INTERNAL_LINK = /^(\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?\/?(?:\?[a-z0-9=&_-]*)?(?:#[a-z0-9-]+)?|#[a-z0-9-]+)$/i;

async function sourceFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(entries.map((entry) => {
    const url = new URL(`${entry.name}${entry.isDirectory() ? "/" : ""}`, dir);
    return entry.isDirectory() ? sourceFiles(url) : /\.(jsx?|tsx?)$/.test(entry.name) ? [url] : [];
  }));
  return files.flat();
}

test("every fixed route in App.jsx is listed in siteLinks.js", async () => {
  const app = await readFile(new URL("App.jsx", SRC), "utf8");
  const routes = [...app.matchAll(/<Route path="([^"]+)"/g)].map((match) => match[1]);
  // Dynamic (":slug") and catch-all ("*", "/old/*" redirects) routes are not pages of their own.
  const fixed = routes.filter((path) => !path.includes(":") && !path.includes("*") && path !== "/blog");
  const listed = new Set(SITE_PAGES.map((page) => page.path));
  const missing = fixed.filter((path) => !listed.has(path));
  assert.deepEqual(missing, [], `Add these pages to src/siteLinks.js: ${missing.join(", ")}`);
  for (const page of SITE_PAGES) assert.ok(routes.includes(page.path), `${page.path} in siteLinks.js has no <Route>`);
});

test("every linkable section id exists on the website", async () => {
  const sources = (await Promise.all((await sourceFiles(SRC)).map((url) => readFile(url, "utf8")))).join("\n");
  for (const section of SITE_SECTIONS) {
    assert.ok(new RegExp(`id=["{\`']*${section.id}["}\`']|["']${section.id}["']`).test(sources), `#${section.id} (${section.label}) was not found in src`);
  }
});

test("site-links.json offers valid, unique website links", () => {
  const { links } = buildSiteLinks();
  assert.ok(links.length >= 20);
  for (const link of links) {
    assert.match(link.to, INTERNAL_LINK, link.to);
    assert.ok(link.label && link.label.length <= 60, link.to);
  }
  assert.equal(new Set(links.map((link) => link.to)).size, links.length);
  assert.ok(!links.some((link) => link.to === "/privacy-policy"), "legal pages are not offered as button links");
});

test("sitemap and titles come from the same list", () => {
  const sitemap = buildSitemap("https://example.test/");
  assert.match(sitemap, /<loc>https:\/\/example\.test\/about<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/example\.test\/incubate\/apply<\/loc>/);
  assert.doesNotMatch(sitemap, /newsletter/);
  assert.equal(ROUTE_TITLES["/about"], "About ProJenius | Product Development & EdTech, Madurai");
  assert.equal(ROUTE_TITLES["/"], "Product Development, IoT & Software in Madurai | ProJenius");
});

test("every indexed page has a search-length title and description", () => {
  for (const page of SITE_PAGES.filter((p) => p.sitemap)) {
    const title = ROUTE_TITLES[page.path];
    const description = ROUTE_DESCRIPTIONS[page.path];
    assert.ok(title && title.length <= 60, `${page.path}: title "${title}" (${title?.length}) must be 1–60 characters`);
    assert.ok(description && description.length >= 110 && description.length <= 160, `${page.path}: description (${description?.length}) must be 110–160 characters`);
  }
});

test("every sitemap page gets its own pre-built HTML: title, description, canonical, breadcrumb", async () => {
  const { SITE_PAGES, buildPageHtml, buildBreadcrumb } = await import("../src/siteLinks.js");
  const shell = `<html><head><title>Home</title>
    <meta name="description" content="home" />
    <link rel="canonical" href="https://projenius.in/" />
    <meta property="og:title" content="Home" />
    <meta property="og:description" content="home" />
    <meta property="og:url" content="https://projenius.in/" />
    <meta name="twitter:title" content="Home" />
    <meta name="twitter:description" content="home" />
  </head><body></body></html>`;
  for (const page of SITE_PAGES.filter((entry) => entry.sitemap && entry.path !== "/")) {
    const html = buildPageHtml(shell, page, "https://projenius.in");
    assert.ok(!html.includes("<title>Home</title>"), `${page.path} has its own title`);
    assert.ok(html.includes(`<link rel="canonical" href="https://projenius.in${page.path}" />`), `${page.path} canonical`);
    assert.ok(!html.includes('content="home"'), `${page.path} has its own description`);
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
    const crumb = JSON.parse(json);
    assert.equal(crumb["@type"], "BreadcrumbList");
    assert.equal(crumb.itemListElement.at(-1).item, `https://projenius.in${page.path}`);
  }
  const apply = SITE_PAGES.find((entry) => entry.path === "/incubate/apply");
  assert.deepEqual(buildBreadcrumb(apply, "https://projenius.in").itemListElement.map((item) => item.name), ["ProJenius", "Startup & Innovation", "Apply for Incubation"]);
});
