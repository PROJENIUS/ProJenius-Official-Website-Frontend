/* =========================================================
   PCB DESIGN & FABRICATION PAGE
   The board: ProJenius designs it, a manufacturing partner
   makes it (one board or many), ProJenius tests it, shows a
   working demo and hands it over.
   Hero (split, with the four stages) → complete PCB solutions
   (6 stages) → how we work (4 steps) → our work & engineering
   (6 photos) → common questions (10) → closing card.
   Application areas was removed (backup-before-cleanup/PCB-ApplicationAreas).
   Every section animates on scroll, up and down (useScrollReveal).

   Not mounted any more (files kept): PCBCapabilities,
   PCBWorkflow, PCBBoard. The shared ProjectShowcase is replaced
   here by PCBWork.
========================================================= */

import { useRef } from "react";

import PCBDesignFabricationHero from "../../../Components/Solutions/PCBDesignFabrication/PCBDesignFabricationHero/PCBDesignFabricationHero.jsx";
import WhatWeDo from "../../../Components/Solutions/PCBDesignFabrication/WhatWeDo/WhatWeDo.jsx";
import HowWeWork from "../../../Components/Solutions/PCBDesignFabrication/HowWeWork/HowWeWork.jsx";
import OurWorkAndEngineering from "../../../Components/Solutions/PCBDesignFabrication/OurWorkAndEngineering/OurWorkAndEngineering.jsx";
import Questions from "../../../Components/Solutions/PCBDesignFabrication/Questions/Questions.jsx";
import useScrollReveal from "../../../hooks/useScrollReveal.js";
import "../../../styles/pages/SolutionsPages.css";
import StartAPCBRequirement from "../../../Components/Solutions/PCBDesignFabrication/StartAPCBRequirement/StartAPCBRequirement.jsx";

export default function PCBDesignFabricationPage() {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);

  return (
    <main ref={pageRef} className="pjsv-page pjsv-pcb">
      <PCBDesignFabricationHero />

      <WhatWeDo />

      <HowWeWork />
      <OurWorkAndEngineering />
      <Questions />

      <StartAPCBRequirement />
    </main>
  );
}
