/* =========================================================
   SOFTWARE DEVELOPMENT PAGE
   Only composes the sections; each section owns its JSX and CSS.

   Journey: what we build → how AI/automation fits → new build or
   improvement → how the work runs → after launch → estimate.
   Hero: ServiceHero (copy left, SoftwareHeroVisual right).
   Retired from this page (files kept, unmounted):
   HowWeTurn (8-step process; backup-before-cleanup/HowWeTurn-8-steps),
   DevelopmentHero, DifferentTechnologies
   (repeated WhatWeBuild), AlreadyHaveADigitalProduct (repeated
   ExistingProducts), WhyBuildWithProJenius (repeated
   OurApproach).
========================================================= */

import { useRef } from "react";

import OurApproach from "../../../Components/Solutions/SoftwareDevelopment/OurApproach/OurApproach.jsx";
import WhatWeBuild from "../../../Components/Solutions/SoftwareDevelopment/WhatWeBuild/WhatWeBuild.jsx";
import AiAndAutomation from "../../../Components/Solutions/SoftwareDevelopment/AiAndAutomation/AiAndAutomation.jsx";
import WhereYouStart from "../../../Components/Solutions/SoftwareDevelopment/WhereYouStart/WhereYouStart.jsx";
import ExistingProducts from "../../../Components/Solutions/SoftwareDevelopment/ExistingProducts/ExistingProducts.jsx";
import useScrollReveal from "../../../hooks/useScrollReveal.js";
import "../../../styles/pages/SolutionsPages.css";
import SoftwareDevelopmentHero from "../../../Components/Solutions/SoftwareDevelopment/SoftwareDevelopmentHero/SoftwareDevelopmentHero.jsx";
import ProjectEstimate from "../../../Components/Solutions/SoftwareDevelopment/ProjectEstimate/ProjectEstimate.jsx";

export default function SoftwareDevelopmentPage() {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);

  return (
    <main ref={pageRef} className="pjsv-page pjsv-software">
      <SoftwareDevelopmentHero />

      <OurApproach />
      <WhatWeBuild />
      <AiAndAutomation />
      <WhereYouStart />
      <ExistingProducts />

      <ProjectEstimate />
    </main>
  );
}
