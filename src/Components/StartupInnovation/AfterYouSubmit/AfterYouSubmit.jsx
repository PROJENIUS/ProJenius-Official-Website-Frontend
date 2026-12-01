/* =========================================================
   STARTUP INNOVATION — "After You Submit"
   This section's text and settings; the layout comes from
   Common/Sections/ServiceProcess.
========================================================= */

import ServiceProcess from "../../Common/Sections/ServiceProcess/ServiceProcess.jsx";

export default function AfterYouSubmit() {
  return (
    <ServiceProcess
      id="idea-journey"
      eyebrow="After You Submit"
      title="What Happens to"
      typed={["Your Idea", "Your Submission"]}
      intro="Every submission is read by the team. This is the path from your first message to a decision about support."
      steps={[
        { title: "Submit Your Idea", text: "Share the problem, your idea and where you are today using the form below." },
        { title: "Initial Review", text: "The team reads your submission and notes any questions." },
        { title: "Discussion", text: "We arrange a conversation to understand the idea, the users and your goals." },
        { title: "Feasibility Assessment", text: "We look at what it would take to build: technology, effort and the first milestone." },
        { title: "Support Decision", text: "We agree on the next step together, and the kind of support that fits." },
      ]}
      note="Submitting an idea does not guarantee incubation, funding or resources. Support such as mentorship, technical development or resources is considered case by case, subject to review, eligibility, availability and approval."
    />
  );
}
