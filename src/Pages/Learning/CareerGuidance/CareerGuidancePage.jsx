import { useRef } from "react";
import useScrollReveal from "../../../hooks/useScrollReveal.js";

import CareerGuidanceHero from "../../../Components/Learning/CareerGuidance/CareerGuidanceHero/CareerGuidanceHero.jsx";
import OneToOneMentoringCall from "../../../Components/Learning/CareerGuidance/OneToOneMentoringCall/OneToOneMentoringCall.jsx";
import TargetAudience from "../../../Components/Learning/CareerGuidance/TargetAudience/TargetAudience.jsx";
import GuidanceProcess from "../../../Components/Learning/CareerGuidance/GuidanceProcess/GuidanceProcess.jsx";
import WhyProJenius from "../../../Components/Learning/CareerGuidance/WhyProJenius/WhyProJenius.jsx";
import Questions from "../../../Components/Learning/CareerGuidance/Questions/Questions.jsx";
import ReadyToBegin from "../../../Components/Learning/CareerGuidance/ReadyToBegin/ReadyToBegin.jsx";
import "../../../styles/pages/LearningPages.css";

/* =========================================================
   CAREER GUIDANCE PAGE
   Backgrounds alternate like the homepage:
   hero (navy) → booking (light) → who it is for (navy) →
   guidance process (light) → why ProJenius (navy) →
   FAQ (light) → short closing card (last, white).
========================================================= */

const CareerGuidancePage = () => {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);

  return (
    <main ref={pageRef} className="career-guidance-page-root pjl-page pjl-career">
      <CareerGuidanceHero />
      <OneToOneMentoringCall />
      <TargetAudience />
      <GuidanceProcess />
      <WhyProJenius />
      <Questions />
      <ReadyToBegin />
    </main>
  );
};

export default CareerGuidancePage;
