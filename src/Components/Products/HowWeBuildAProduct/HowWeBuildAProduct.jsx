/* =========================================================
   PRODUCTS — "How We Build a Product"
   This section's text and settings; the layout comes from
   Common/Sections/ServiceProcess.
========================================================= */

import ServiceProcess from "../../Common/Sections/ServiceProcess/ServiceProcess.jsx";
import { SERVICE_ROUTES } from "../../Common/serviceLinks.js";

/* How a ProJenius product is built; each step links to the page that does it. */
const BUILD_STEPS = [
  { title: "Idea", text: "We shape what the product must do and who it is for.", to: SERVICE_ROUTES.startup, linkLabel: "Startup & Innovation" },
  { title: "Software", text: "Apps, dashboards and the logic that runs the product.", to: SERVICE_ROUTES.software, linkLabel: "Software Development" },
  { title: "PCB", text: "The circuit board designed, fabricated and tested.", to: SERVICE_ROUTES.pcb, linkLabel: "PCB Design & Fabrication" },
  { title: "Hardware", text: "Embedded firmware, sensors and devices working together.", to: SERVICE_ROUTES.hardware, linkLabel: "Hardware & Embedded" },
  { title: "Prototype", text: "Enclosure, electronics and software built into one working unit.", to: SERVICE_ROUTES.prototyping, linkLabel: "Rapid Prototyping" },
  { title: "Product", text: "A tested product, ready for real-world use." },
];

export default function HowWeBuildAProduct() {
  return (
    <ServiceProcess
      id="product-build"
      eyebrow="How We Build a Product"
      title="From Idea to"
      typed={["Working Product.", "Real-World Use."]}
      intro="Every ProJenius product goes through the same path. Each step is a service you can also use for your own product."
      steps={BUILD_STEPS}
      tone="dark"
    />
  );
}
