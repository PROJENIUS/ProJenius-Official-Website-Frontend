/* =========================================================
   PRODUCTS — "Our Work"
   This section's text and settings; the layout comes from
   Common/Sections/ProjectShowcase.
========================================================= */

import ProjectShowcase from "../../Common/Sections/ProjectShowcase/ProjectShowcase.jsx";

export default function OurWork() {
  return (
    <ProjectShowcase
      service="all"
      id="product-projects"
      eyebrow="Our Work"
      title="Projects We Have"
      typed={["Built.", "Delivered."]}
      lead="Beyond our own products, these are projects we have built for clients and partners."
    />
  );
}
