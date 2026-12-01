/* =========================================================
   STARTUP INNOVATION — "Submit Your Idea"
   This section's text and settings; the layout comes from
   Common/Forms/EnquiryForm.
========================================================= */

import EnquiryForm from "../../Common/Forms/EnquiryForm/EnquiryForm.jsx";

export default function SubmitYourIdea() {
  return (
    <EnquiryForm
      lockedType="startup"
      sectionId="submit-idea"
      source="startup-innovation"
      eyebrow="Submit Your Idea"
      title="Tell Us What You Want"
      typed={["to Build.", "to Solve.", "to Create."]}
      description="A rough idea is enough to start. Share the problem and where you are today, and we will get back to you to arrange an initial conversation."
    />
  );
}
