/* =========================================================
   RAPID PROTOTYPING PAGE
   ProJenius builds the whole product, from the outside in:
   enclosure, PCB, firmware and app, typically in about 45 days.

   1 Hero            the four layers of one product, exploded
   2 Enclosure       "it starts with the outer box"
   3 End-to-end      the device builds up as you scroll
   4 Five steps      how a project runs, ~45 days
   5 Built with us   real ProJenius projects
   6 Each part       links to the PCB, Hardware and Software
                     pages, plus Startup and Incubate (the one
                     place for links to other pages)
   7 FAQ             sticky questions, shared layout
   8 Closing card

   Backups: backup-before-cleanup/RapidPrototyping-WhatWeBuild-cards/
   and backup-before-cleanup/RapidPrototypingHero-cinematic/.
========================================================= */

import { useRef } from "react";

import RapidPrototypingHero from "../../../Components/Solutions/RapidPrototyping/RapidPrototypingHero/RapidPrototypingHero.jsx";
import ItStartsWithTheOuterBox from "../../../Components/Solutions/RapidPrototyping/ItStartsWithTheOuterBox/ItStartsWithTheOuterBox.jsx";
import EndToEndPrototype from "../../../Components/Solutions/RapidPrototyping/EndToEndPrototype/EndToEndPrototype.jsx";
import BuiltWithUs from "../../../Components/Solutions/RapidPrototyping/BuiltWithUs/BuiltWithUs.jsx";
import ExploreEachPart from "../../../Components/Solutions/RapidPrototyping/ExploreEachPart/ExploreEachPart.jsx";
import useScrollReveal from "../../../hooks/useScrollReveal.js";
import "../../../styles/pages/SolutionsPages.css";
import HowItWorks from "../../../Components/Solutions/RapidPrototyping/HowItWorks/HowItWorks.jsx";
import Questions from "../../../Components/Solutions/RapidPrototyping/Questions/Questions.jsx";
import StartAPrototype from "../../../Components/Solutions/RapidPrototyping/StartAPrototype/StartAPrototype.jsx";

export default function RapidPrototypingPage() {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);

  return (
    <main ref={pageRef} className="pjsv-page pjsv-prototyping">
      <RapidPrototypingHero />

      <ItStartsWithTheOuterBox />

      <EndToEndPrototype />

      <HowItWorks />

      <BuiltWithUs />

      <ExploreEachPart />

      <Questions />

      <StartAPrototype />
    </main>
  );
}
