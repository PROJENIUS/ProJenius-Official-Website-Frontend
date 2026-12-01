/* =========================================================
   PCBDESIGN FABRICATION — "Start a PCB Requirement"
   This section's text and settings; the layout comes from
   Common/Sections/ServiceCTA.
========================================================= */

import ServiceCTA from "../../../Common/Sections/ServiceCTA/ServiceCTA.jsx";
import { contactLink, RELATED } from "../../../Common/serviceLinks.js";

export default function StartAPCBRequirement() {
  return (
    <ServiceCTA
      id="pcb-cta"
      eyebrow="Start a PCB Requirement"
      title="Share Your Circuit,"
      typed={["Get a Board Plan", "Get Clear Next Steps"]}
      text="Whether you have a full schematic or only know what the board must do, tell us about it and we will suggest the right starting point."
      primary={{ label: "Discuss PCB Requirements", to: contactLink("development", "pcb-design-fabrication") }}
      checklistTitle="What helps us start"
      checklist={[
        "A schematic or block diagram, if you have one",
        "Key components, or a component list",
        "Board size, connectors and mounting constraints",
        "How many boards you need",
        "Your timeline",
      ]}
      related={[
        { ...RELATED.hardware, question: "Need firmware or electronics integration?" },
        { ...RELATED.prototyping, question: "Need the whole product built?" },
        { ...RELATED.startup, question: "Developing a complete product?" },
      ]}
    />
  );
}
