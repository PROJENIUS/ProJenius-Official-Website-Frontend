/* =========================================================
   PRODUCTS — "Questions"
   This section's text and settings; the layout comes from
   Common/Sections/ServiceFaq.
========================================================= */

import ServiceFaq from "../../Common/Sections/ServiceFaq/ServiceFaq.jsx";

const FAQ_ITEMS = [
  {
    q: "Can ProJenius build a product from my idea?",
    a: "Yes. We take an idea through planning, software, PCB, hardware and prototyping to a working product. You can start with just the idea.",
  },
  {
    q: "I only have a rough idea. Is that enough?",
    a: "Yes. A rough idea is enough to start. We help you shape what the product must do before anything is built.",
  },
  {
    q: "Do you build both hardware and software?",
    a: "Yes. Our team works on software, PCB design, embedded hardware and the enclosure together, so the parts fit and work as one product.",
  },
  {
    q: "How long does it take to get a working prototype?",
    a: "It depends on the product. A complete prototype typically takes around 45 days once the requirement is clear. We share the timeline before we start.",
  },
  {
    q: "Can I buy or use the products shown on this page?",
    a: "Use the button on each product, or message us on WhatsApp. The groundnut processing machine has its own website with full details.",
  },
  {
    q: "Can students build their own product with ProJenius?",
    a: "Yes. Students and makers can build their own product with our lab, tools and team through Incubate at ProJenius on the Startup page.",
  },
  {
    q: "How do I start?",
    a: "Tap Discuss Your Product or message us on WhatsApp with your idea. Our team will get back to you to plan the next step.",
  },
];

export default function Questions() {
  return (
    <ServiceFaq
      id="products-faq"
      items={FAQ_ITEMS}
      askTo="/contact?type=development&from=products"
      secondary={{ label: "Build Your Product", to: "#product-idea" }}
      lead="Can't find your answer? Ask us directly. A rough idea is enough to start."
    />
  );
}
