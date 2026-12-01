/* =========================================================
   RAPID PROTOTYPING — "Questions"
   This section's text and settings; the layout comes from
   Common/Sections/ServiceFaq.
========================================================= */

import ServiceFaq from "../../../Common/Sections/ServiceFaq/ServiceFaq.jsx";
import { Link } from "react-router-dom";
import { SERVICE_ROUTES, contactLink } from "../../../Common/serviceLinks.js";

/* Answers use only what ProJenius has confirmed (no fixed prices). */
const FAQ_ITEMS = [
  {
    q: "How long does a prototype take?",
    a: "A complete prototype typically takes about 45 days. The exact timeline depends on the project and is agreed in the scope before work starts.",
  },
  {
    q: "Do you build the whole product, or only parts of it?",
    a: "Both. We can build the whole prototype (enclosure, electronics, firmware and app) or only the part you need.",
  },
  {
    q: "Why do you design the enclosure first?",
    a: "The enclosure sets the size of the board, where the buttons and ports go, how heat escapes and how the product survives a drop. Designing it first means everything inside fits the first time.",
  },
  {
    q: "What do I need to start? Is a sketch enough?",
    a: "Yes, a sketch or a photo is enough. Tell us what the product should do; a CAD file, key dimensions and your timeline help if you have them.",
  },
  {
    q: "Which materials do you print in?",
    a: "PLA, PETG, TPU and resin, chosen for how the part will be used: strength, flexibility, heat or finish.",
  },
  {
    q: "Who makes the circuit board?",
    a: (
      <>
        We design the board to fit the enclosure and our manufacturing partner makes it. We then test it on the
        prototype. More on <Link to={SERVICE_ROUTES.pcb}>PCB Design &amp; Fabrication</Link>.
      </>
    ),
  },
  {
    q: "Can the prototype connect to an app?",
    a: (
      <>
        Yes. We connect the device over Wi-Fi or Bluetooth to a dashboard or companion app. See{" "}
        <Link to={SERVICE_ROUTES.software}>Software Development</Link>.
      </>
    ),
  },
  {
    q: "What do I get at handover?",
    a: "A working, tested prototype shown to you in a live demo, along with the design files, the source code and a clear path to production.",
  },
  {
    q: "Can the design go into production later?",
    a: "Yes. The enclosure is printable today and designed so it can be moulded later, and the handover includes a path to production.",
  },
  {
    q: "How much does a prototype cost?",
    a: "It depends on what the product needs. After a free discovery call we share a scope with clear deliverables, timeline and price, so there are no surprises.",
  },
];

export default function Questions() {
  return (
    <ServiceFaq id="prototyping-faq" items={FAQ_ITEMS} askTo={contactLink("development", "prototyping-faq")} />
  );
}
