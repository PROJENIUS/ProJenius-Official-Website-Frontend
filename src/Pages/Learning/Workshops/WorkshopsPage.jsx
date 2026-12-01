import { useRef } from "react";
import useScrollReveal from "../../../hooks/useScrollReveal.js";

import WorkshopFormats from "../../../Components/Learning/Workshops/WorkshopFormats/WorkshopFormats.jsx";
import WorkshopAreas from "../../../Components/Learning/Workshops/WorkshopAreas/WorkshopAreas.jsx";
import OurProcess from "../../../Components/Learning/Workshops/OurProcess/OurProcess.jsx";

import WorkshopGallery from "../../../Components/Learning/Workshops/WorkshopGallery/WorkshopGallery.jsx";
import WorkshopsHero from "../../../Components/Learning/Workshops/WorkshopsHero/WorkshopsHero.jsx";
import "../../../styles/pages/LearningPages.css";
import Questions from "../../../Components/Learning/Workshops/Questions/Questions.jsx";

/* Page flow (backgrounds alternate like the homepage):
   hero (navy) → areas (light) → formats (navy) → process (light) →
   experiences / participant stories (shown once real content is added) →
   workshop gallery (navy) → FAQ (last, light). */
export default function Workshop() {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);

  return (
    <main ref={pageRef} className="pjl-page pjl-workshops">
      <WorkshopsHero />
      <WorkshopAreas />
      <WorkshopFormats />
      <OurProcess />
      <WorkshopGallery />
      <Questions />
    </main>
  );
}
