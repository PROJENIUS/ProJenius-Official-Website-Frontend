import { useRef } from "react";

import ContactHero from "../../Components/Contact/ContactHero/ContactHero.jsx";
import AfterYouWrite from "../../Components/Contact/AfterYouWrite/AfterYouWrite.jsx";
import useScrollReveal from "../../hooks/useScrollReveal.js";
import "../../styles/pages/LearningPages.css";
import Questions from "../../Components/Contact/Questions/Questions.jsx";
import StartAnEnquiry from "../../Components/Contact/StartAnEnquiry/StartAnEnquiry.jsx";

/* =========================================================
   CONTACT PAGE
   Page flow (backgrounds alternate like the homepage):
   hero (navy) → enquiry form (light) → what happens next
   (navy) → direct channels (white).

   Each section manages its own JSX, CSS, state and
   interactions; the shared reveal motion comes from
   useScrollReveal + LearningPages.css (main.pjl-page).
========================================================= */

const Contact = () => {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);

  return (
    <main ref={pageRef} className="pjl-page pj-contact-page">
      <ContactHero />
      <StartAnEnquiry />
      <AfterYouWrite />
      <Questions />
    </main>
  );
};

export default Contact;
