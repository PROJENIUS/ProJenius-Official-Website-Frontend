/* =========================================================
   CONTACT — "Questions"
   This section's text and settings; the layout comes from
   Common/Sections/ServiceFaq.
========================================================= */

import ServiceFaq from "../../Common/Sections/ServiceFaq/ServiceFaq.jsx";

const CONTACT_FAQS = [
  {
    q: "What should I include in my enquiry?",
    a: "Share a short description of what you need, your main goal and any useful timeline or requirements. A clear starting point is enough; you do not need a complete specification.",
  },
  {
    q: "What can I contact ProJenius about?",
    a: "You can ask about software and product development, hardware and IoT, PCB design, workshops, courses, internships, careers or partnerships.",
  },
  {
    q: "How else can I reach the team?",
    a: "Call or WhatsApp us at +91 89254 50473, or email teamprojenius@gmail.com. The contact cards at the top of this page open each option.",
  },
  {
    q: "Where is the ProJenius office?",
    a: "Our office is in Madurai, Tamil Nadu. Use the map in the footer to open the location and get directions.",
  },
  {
    q: "Can I contact you if my idea is still at an early stage?",
    a: "Yes. Tell us what you are trying to solve and what you have in mind so far. We can discuss possible next steps from there.",
  },
  {
    q: "Do I need a complete technical specification before contacting you?",
    a: "No. A short description of the problem, your goal and any known requirements is a good place to start.",
  },
  {
    q: "Can students and institutions ask about learning programmes?",
    a: "Yes. Contact us about courses, internships, workshops or training for your institution, and include the topic or programme you are interested in.",
  },
  {
    q: "What happens after I submit the contact form?",
    a: "You’ll see a submission confirmation. Our team reviews the enquiry and follows up using the email address or phone number you provided.",
  },
];

export default function Questions() {
  return (
    <ServiceFaq
      id="contact-faq"
      items={CONTACT_FAQS}
      askTo="#pj-contact-help"
      lead="Need help deciding what to include? Send us a short enquiry and we’ll guide you from there."
    />
  );
}
