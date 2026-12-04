/* =============================================================================
   SITE LINKS — the one list of public pages and linkable sections
   -----------------------------------------------------------------------------
   Adding a page or a section? Add it here and everything follows:
     • the browser tab title (App.jsx)
     • sitemap.xml for Google (generated at build, see vite.config.js)
     • /site-links.json, which the admin panel reads, so the new page appears
       in Admin → Home Hero → button "Opens" without any admin change
   test/siteLinks.test.js fails if a <Route> in App.jsx is missing here or a
   section id below no longer exists on its page.

   Plain data only: this file is also read by vite.config.js in Node.
   ============================================================================= */

export const COMPANY_DISPLAY_NAME = "ProJenius Innovation Technology";

/* path      the route in App.jsx
   label     short name, used in the admin link list
   title        browser tab title and search result title (under 60 chars)
   description  search result snippet and share text (110–160 chars)
   sitemap   listed for Google (and given its own pre-built HTML page)
   parent    path of the page it sits under, for the Google breadcrumb
   link      offered as a button destination in the admin panel */
export const SITE_PAGES = [
  { path: "/", label: "Home", title: "Product Development, IoT & Software in Madurai | ProJenius", description: "ProJenius in Madurai builds products from idea to working prototype: IoT and embedded systems, PCBs and software, plus hands-on courses and internships.", sitemap: true, link: true },
  { path: "/about", label: "About Us", title: "About ProJenius | Product Development & EdTech, Madurai", description: "ProJenius Innovation Technology is a product development, startup innovation and EdTech company in Madurai. Meet our founders and see our journey and awards.", sitemap: true, link: true },
  { path: "/services/development", label: "Software Development", title: "Software Development Company in Madurai | ProJenius", description: "Websites, web and mobile apps, SaaS platforms, AI and automation, built around your business by ProJenius, a software development company in Madurai.", sitemap: true, link: true },
  { path: "/services/hardware-embedded-systems", label: "Hardware & Embedded Systems", title: "Hardware & Embedded Systems Development | ProJenius", description: "Sensors, microcontroller systems, firmware and connected IoT devices, built by ProJenius in Madurai from the first circuit to a working prototype.", sitemap: true, link: true },
  { path: "/services/pcb-design-fabrication", label: "PCB Design & Fabrication", title: "PCB Design & Fabrication in Madurai | ProJenius", description: "Schematic design, PCB layout and partner manufacturing for one board or many, then testing, a working demo and handover. PCB services by ProJenius.", sitemap: true, link: true },
  { path: "/services/rapid-prototyping", label: "Rapid Prototyping", title: "Rapid Prototyping Services in Madurai | ProJenius", description: "Enclosure design, 3D printing, PCB, firmware and app built together, from your idea to a working prototype in about 45 days. Rapid prototyping by ProJenius.", sitemap: true, link: true },
  { path: "/services/courses", label: "Courses", title: "Technology Courses in Madurai | ProJenius", description: "Hands-on technology courses from ProJenius in Madurai, with live classes and practical projects in software development, AI, data science and more.", sitemap: true, link: true },
  { path: "/services/internship", label: "Internships", title: "Technology Internship in Madurai | ProJenius", description: "Guided 1, 3 or 6 month technology internships at ProJenius, Madurai, with mentor support and live projects in software, IoT, AI and embedded systems.", sitemap: true, link: true },
  { path: "/workshop", label: "Workshops", title: "Technology Workshops for Colleges | ProJenius", description: "Hands-on workshops for colleges and institutions in AI, IoT, robotics, software, electronics and rapid prototyping, designed around your students.", sitemap: true, link: true },
  { path: "/services/career-guidance", label: "Career Guidance", title: "1:1 Tech Career Guidance & Mentoring | ProJenius", description: "1:1 career guidance calls with ProJenius mentors: career roadmaps, resume building, interview preparation and LinkedIn optimization for students and freshers.", sitemap: true, link: true },
  { path: "/startup-and-innovation", label: "Startup & Innovation", title: "Startup & Innovation | ProJenius", description: "From just an idea to one complete product: problem understanding, prototyping, PCB design, software building and incubation at ProJenius in Madurai.", sitemap: true, link: true },
  { path: "/incubate/apply", parent: "/startup-and-innovation", label: "Apply for Incubation", title: "Apply for Startup Incubation in Madurai | ProJenius", description: "Apply for startup incubation at ProJenius in Madurai. Share your startup idea, team, development stage and support needs through our online application.", sitemap: true, link: true },
  { path: "/products", label: "Products", title: "IoT, Smart Cradle & Agri Machine Products | ProJenius", description: "ProJenius products: a groundnut-to-peanut processing machine, the IoT Learning Kit and an IoT smart baby cradle with cry detection and auto-rocking.", sitemap: true, link: true },
  { path: "/news-insights", label: "News & Insights", title: "News, Events & Technology Insights | ProJenius", description: "News and technology insights from ProJenius, Madurai: company updates, events, workshops, AI, IoT and product development stories from our team.", sitemap: true, link: true },
  { path: "/contact", label: "Contact Us", title: "Contact ProJenius | Technology Company in Madurai", description: "Contact ProJenius in Madurai for software, hardware, PCB, prototyping, courses, internships, workshops or partnerships. Send an enquiry, call or WhatsApp.", sitemap: true, link: true },
  { path: "/services/courses/terms", parent: "/services/courses", label: "Live Training Refund Policy", title: "Live Training Refund Policy | ProJenius", description: "Course registration terms and refund policy for ProJenius live training: payments, schedules, cancellations and how refunds are handled.", sitemap: true, link: false },
  { path: "/terms", label: "Terms & Conditions", title: "Terms & Conditions | ProJenius", description: "Terms and conditions for using the ProJenius Innovation Technology website, services, training programmes and payments.", sitemap: true, link: false },
  { path: "/privacy-policy", label: "Privacy Policy", title: "Privacy Policy | ProJenius", description: "How ProJenius Innovation Technology, Madurai, collects, uses, stores and protects personal information shared through our website and forms.", sitemap: true, link: false },
  { path: "/cookie-policy", label: "Cookie Policy", title: "Cookie Policy | ProJenius", description: "Cookie Policy for the ProJenius website: essential storage, optional analytics, and cookies set by Razorpay, Google Maps and YouTube.", sitemap: true, link: false },
  // Old address of Startup & Innovation; redirects there (kept for its title only).
  { path: "/startup", label: "Startup & Innovation", title: "Startup & Innovation | ProJenius", sitemap: false, link: false },
  // Redirects to /startup-and-innovation#startup-incubate; kept for its title only.
  { path: "/incubate", label: "Startup Incubation", title: "Startup Incubation in Madurai | ProJenius", sitemap: false, link: false },
  { path: "/newsletter/confirm", label: "Newsletter Subscription", title: "Newsletter Subscription | ProJenius", sitemap: false, link: false },
];

/* Places inside a page a button can jump to. `id` must exist on that page. */
export const SITE_SECTIONS = [
  { to: "#home-services", id: "home-services", label: "Home · Our Services" },
  { to: "#home-training", id: "home-training", label: "Home · Our Training Program" },
  { to: "#home-updates", id: "home-updates", label: "Home · Highlights & Updates" },
  { to: "#home-products", id: "home-products", label: "Home · Products & Innovations" },
  { to: "#home-projects", id: "home-projects", label: "Home · Our Projects" },
  { to: "#home-achievements", id: "home-achievements", label: "Home · Achievements & Recognition" },
  { to: "/services/courses#course-catalog", id: "course-catalog", label: "Courses · Course catalogue" },
  { to: "/services/internship#internship-domains", id: "internship-domains", label: "Internships · Domains" },
  { to: "/startup-and-innovation#startup-incubate", id: "startup-incubate", label: "Startup · Incubate at ProJenius" },
  { to: "/contact?type=incubation#pj-contact-help", id: "pj-contact-help", label: "Contact · Startup incubation" },
  { to: "/contact?type=general#pj-contact-help", id: "pj-contact-help", label: "Contact · General enquiry" },
  { to: "/contact?type=partnership#pj-contact-help", id: "pj-contact-help", label: "Contact · Partnership enquiry" },
];

/** Tab titles by path, for App.jsx. */
export const ROUTE_TITLES = Object.fromEntries([
  ...SITE_PAGES.map((page) => [page.path, page.title || `${page.label} | ProJenius`]),
  ["/404", "Page Not Found | ProJenius"],
]);

/** Search snippets by path, for App.jsx (meta description, og and twitter). */
export const ROUTE_DESCRIPTIONS = Object.fromEntries([
  ...SITE_PAGES.filter((page) => page.description).map((page) => [page.path, page.description]),
  ["/404", "This page could not be found. Explore ProJenius services, courses, internships and workshops, or contact our team in Madurai."],
]);

/** What /site-links.json serves: sections first, then pages A–Z. */
export function buildSiteLinks() {
  const pages = SITE_PAGES.filter((page) => page.link).map((page) => ({ label: page.label, to: page.path }));
  return {
    version: 1,
    links: [...SITE_SECTIONS.map(({ to, label }) => ({ label, to })), ...pages.sort((a, b) => a.label.localeCompare(b.label))],
  };
}

export function buildSitemap(origin, lastmod = new Date().toISOString().slice(0, 10)) {
  const base = origin.replace(/\/+$/, "");
  const urls = SITE_PAGES.filter((page) => page.sitemap).map((page) => `  <url><loc>${base}${page.path}</loc><lastmod>${lastmod}</lastmod></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

const escapeHtml = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Google breadcrumb for a page: Home › (parent ›) page. */
export function buildBreadcrumb(page, origin) {
  const base = origin.replace(/\/+$/, "");
  const trail = [{ name: "ProJenius", path: "/" }];
  const parent = page.parent && SITE_PAGES.find((entry) => entry.path === page.parent);
  if (parent) trail.push({ name: parent.label, path: parent.path });
  trail.push({ name: page.label, path: page.path });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((step, index) => ({ "@type": "ListItem", position: index + 1, name: step.name, item: `${base}${step.path === "/" ? "/" : step.path}` })),
  };
}

/** The built index.html, rewritten for one page: its own title, description,
    canonical, share tags and breadcrumb, so search engines read them without
    running JavaScript. The app itself is unchanged. */
export function buildPageHtml(html, page, origin) {
  const base = origin.replace(/\/+$/, "");
  const url = `${base}${page.path}`;
  const title = escapeHtml(page.title || `${page.label} | ProJenius`);
  const description = escapeHtml(page.description || "");
  const swap = (source, pattern, replacement) => source.replace(pattern, replacement);
  let out = html;
  out = swap(out, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  out = swap(out, /<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${description}" />`);
  out = swap(out, /<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${url}" />`);
  out = swap(out, /<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${title}" />`);
  out = swap(out, /<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${description}" />`);
  out = swap(out, /<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${url}" />`);
  out = swap(out, /<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${title}" />`);
  out = swap(out, /<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${description}" />`);
  const breadcrumb = JSON.stringify(buildBreadcrumb(page, origin)).replace(/</g, "\u003c");
  return out.replace("</head>", `    <script type="application/ld+json">${breadcrumb}</script>
  </head>`);
}
