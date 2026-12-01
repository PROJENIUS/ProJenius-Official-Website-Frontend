/* =========================================================
   STARTUP INNOVATION — "Questions"
   This section's text and settings; the layout comes from
   Common/Sections/ServiceFaq.
========================================================= */

import ServiceFaq from "../../Common/Sections/ServiceFaq/ServiceFaq.jsx";

const FAQ_ITEMS = [
  { q: "Can I approach ProJenius with only an idea?", a: "Yes. A rough idea is enough to start. We help you shape it into a clear problem and a plan." },
  { q: "Do I need a complete technical specification?", a: "No. You do not need a full specification. We work through the requirements with you in the first conversations." },
  { q: "Can ProJenius help with prototype development?", a: "Yes. We support the path from research and design to a working prototype or first version of the product." },
  { q: "Can you help with both software and hardware?", a: "Yes. We work across software and hardware, so one idea can combine both in a single build." },
  { q: "Do you support AI/ML and SaaS ideas?", a: "Yes. AI/ML and SaaS ideas are part of what we support, from the data and models to the product around them." },
  { q: "Can you help with PCB and 3D prototype development?", a: "Yes. We support PCB design and 3D design and printing to turn a concept into something you can hold and test." },
  { q: "Do you provide patent support?", a: "We guide you on how to start the process of protecting your idea and what to prepare." },
  { q: "Do you provide startup registration support?", a: "Yes. We guide you on setting up the business and the registrations and paperwork it needs." },
  { q: "Can students approach ProJenius?", a: "Yes. Students are welcome to approach us with project ideas and academic innovation work." },
  { q: "Is incubation at ProJenius free?", a: "Yes. Joining the incubation programme is free. Training, reserved workspace seats, lab access and other optional services are paid separately, depending on what you choose. The team will discuss any charges with you before you commit." },
  { q: "How do we start?", a: "Send us a short message about your idea. We reply to arrange an initial conversation about what you want to build." },
];

export default function Questions() {
  return (
    <ServiceFaq id="startup-faq" items={FAQ_ITEMS} askTo="/contact?type=startup&from=startup-faq" />
  );
}
