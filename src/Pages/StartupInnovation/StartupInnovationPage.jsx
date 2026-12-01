/* =========================================================
   STARTUP & INNOVATION PAGE
   For people with just an idea: ProJenius takes it all the way
   to one complete product. Incubation is part of this page
   (the /incubate page and its apply form hold the details).
   Navy / light sections alternate strictly.

   1 Hero                         idea → complete product (navy)
   2 Who we support               (light)
   3 Technology pathways          pick an idea type (navy)
   4 Incubate at ProJenius        facilities + apply (light)
   5 After you submit             (navy)
   6 Submit your idea             the Contact page's startup form,
                                  locked to startup (light)
   7 Questions                    (navy)
========================================================= */

import { useRef } from "react";

import StartupInnovationHero from "../../Components/StartupInnovation/StartupInnovationHero/StartupInnovationHero.jsx";
import WhoWeSupport from "../../Components/StartupInnovation/WhoWeSupport/WhoWeSupport.jsx";
import TechnologyPathways from "../../Components/StartupInnovation/TechnologyPathways/TechnologyPathways.jsx";
import IncubateAtProjenius from "../../Components/StartupInnovation/IncubateAtProjenius/IncubateAtProjenius.jsx";
import useScrollReveal from "../../hooks/useScrollReveal.js";
import "../../styles/pages/SolutionsPages.css";
import AfterYouSubmit from "../../Components/StartupInnovation/AfterYouSubmit/AfterYouSubmit.jsx";
import Questions from "../../Components/StartupInnovation/Questions/Questions.jsx";
import SubmitYourIdea from "../../Components/StartupInnovation/SubmitYourIdea/SubmitYourIdea.jsx";

export default function StartupInnovationPage() {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);

  return (
    <main ref={pageRef} className="pjsv-page pjsv-startup">
      <StartupInnovationHero />

      <WhoWeSupport />

      <TechnologyPathways />

      <IncubateAtProjenius />

      <AfterYouSubmit />

      {/* The same form as the Contact page's "Startup & Innovation" enquiry
          (same fields, required rules, attachment and backend), locked to
          startup. Edit it once in Common/Forms/EnquiryForm. */}
      <SubmitYourIdea />

      <Questions />
    </main>
  );
}
