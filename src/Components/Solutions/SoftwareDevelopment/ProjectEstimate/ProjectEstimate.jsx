/* =========================================================
   SOFTWARE DEVELOPMENT — "Project Estimate"
   This section's text and settings; the layout comes from
   Common/Sections/ServiceCTA.
========================================================= */

import ServiceCTA from "../../../Common/Sections/ServiceCTA/ServiceCTA.jsx";
import { contactLink, RELATED } from "../../../Common/serviceLinks.js";

const ENQUIRY = contactLink("development", "software-development");

export default function ProjectEstimate() {
  return (
    <ServiceCTA
      id="software-estimate"
      eyebrow="Project Estimate"
      title="Get a Clear Estimate for"
      typed={["Your Project", "Your Product", "Your Idea"]}
      text="There is no one-size price list. Every estimate is prepared for your requirement, so share what you want to build and we will come back with a scope, an estimate and the next steps."
      primary={{ label: "Get a Project Estimate", to: ENQUIRY }}
      checklistTitle="What an estimate depends on"
      checklist={[
        "Scope: the pages, screens and users involved",
        "Features and how complex they are",
        "Integrations with other systems, APIs or data",
        "Technical requirements such as hosting and security",
        "Your timeline",
      ]}
      related={[
        { ...RELATED.hardware, question: "Need electronics or a connected device for your product?" },
        { ...RELATED.prototyping, question: "Need a physical prototype alongside the software?" },
        { ...RELATED.startup, question: "Building a complete product from an idea?" },
      ]}
    />
  );
}
