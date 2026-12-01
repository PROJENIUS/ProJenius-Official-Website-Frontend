/* =========================================================
   RAPID PROTOTYPING — "Start a Prototype"
   This section's text and settings; the layout comes from
   Common/Sections/ServiceCTA.
========================================================= */

import ServiceCTA from "../../../Common/Sections/ServiceCTA/ServiceCTA.jsx";
import { contactLink } from "../../../Common/serviceLinks.js";

export default function StartAPrototype() {
  return (
    <ServiceCTA
      id="prototyping-cta"
      eyebrow="Start a Prototype"
      title="Bring Your Idea,"
      typed={["We Will Build It", "We Will Help Shape It"]}
      text="A sketch or a photo is enough to start. Tell us what the product should do and we will plan the build with you."
      primary={{ label: "Discuss Your Prototype", to: contactLink("development", "rapid-prototyping") }}
      checklistTitle="What to bring"
      checklist={[
        "A sketch, photo or reference of the idea",
        "A CAD file, if you already have one",
        "Key dimensions and anything it must fit around",
        "Whether it needs to look right, work, or both",
        "Quantity and timeline",
      ]}
    />
  );
}
