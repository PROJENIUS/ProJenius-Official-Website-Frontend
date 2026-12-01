/* =========================================================
   RAPID PROTOTYPING — "How It Works"
   This section's text and settings; the layout comes from
   Common/Sections/ServiceProcess.
========================================================= */

import ServiceProcess from "../../../Common/Sections/ServiceProcess/ServiceProcess.jsx";

export default function HowItWorks() {
  return (
    <ServiceProcess
      id="prototyping-process"
      eyebrow="How It Works"
      title="Five Steps From"
      typed={["Idea to Product", "Idea to Prototype"]}
      intro="A complete prototype typically takes about 45 days, depending on the project."
      steps={[
        { title: "Free Discovery Call", text: "You explain the idea; we ask the right questions." },
        { title: "Scope & Quote", text: "Clear deliverables, timeline and price. No surprises." },
        { title: "Design", text: "CAD, schematic and app screens, reviewed with you." },
        { title: "Prototype & Test", text: "We build, test and iterate until it works." },
        { title: "Handover", text: "Files, source code and a path to production." },
      ]}
    />
  );
}
