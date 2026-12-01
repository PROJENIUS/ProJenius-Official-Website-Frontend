/* =========================================================
   WORKSHOPS — "Questions"
   This section's text and settings; the layout comes from
   Common/Sections/ServiceFaq.
========================================================= */

import ServiceFaq from "../../../Common/Sections/ServiceFaq/ServiceFaq.jsx";
import { WORKSHOP_FAQS } from "./workshopFaqData.js";

const FAQ_ITEMS = WORKSHOP_FAQS.map(({ question, answer }) => ({ q: question, a: answer }));

export default function Questions() {
  return (
    <ServiceFaq
      id="workshop-faq"
      items={FAQ_ITEMS}
      askTo="/contact?type=workshop"
      secondary={{ label: "Plan a Workshop", to: "/contact?type=workshop" }}
      lead="Can’t find your answer? Ask us directly and our team will help you plan the right workshop."
    />
  );
}
