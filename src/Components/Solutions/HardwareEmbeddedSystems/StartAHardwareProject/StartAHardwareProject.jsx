/* =========================================================
   HARDWARE EMBEDDED SYSTEMS — "Start a Hardware Project"
   This section's text and settings; the layout comes from
   Common/Sections/ServiceCTA.
========================================================= */

import ServiceCTA from "../../../Common/Sections/ServiceCTA/ServiceCTA.jsx";
import { contactLink, RELATED } from "../../../Common/serviceLinks.js";

export default function StartAHardwareProject() {
  return (
    <ServiceCTA
      id="hardware-cta"
      eyebrow="Start a Hardware Project"
      title="Tell Us What Your Device"
      typed={["Needs to Do", "Should Measure", "Should Control"]}
      text="Whether you have a rough idea or a breadboard prototype, describe the problem and we will help you plan the electronics and firmware behind it."
      primary={{ label: "Discuss Hardware Requirements", to: contactLink("development", "hardware-embedded-systems") }}
      checklistTitle="What helps us start"
      checklist={[
        "What the device should do and for whom",
        "Inputs and sensors, and the outputs you expect",
        "Power source and where it will be used",
        "Connectivity, if any (Wi-Fi, Bluetooth, none)",
        "Quantity and timeline",
      ]}
      related={[
        { ...RELATED.pcb, question: "Need a custom circuit board?" },
        { ...RELATED.prototyping, question: "Need the whole product built?" },
        { ...RELATED.software, question: "Need a dashboard or app for your device?" },
      ]}
    />
  );
}
