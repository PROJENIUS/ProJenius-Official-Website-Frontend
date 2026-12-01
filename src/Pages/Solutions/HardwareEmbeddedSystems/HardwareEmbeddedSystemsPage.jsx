/* =========================================================
   HARDWARE & EMBEDDED SYSTEMS PAGE
   The "brain" of a device: sensing, control, firmware and
   connectivity. Circuit boards live on PCB Design; the whole
   product on Rapid Prototyping.
   Hero → what we build (4 cards) → what we engineer (6
   numbered rows; the row in the middle of the screen lights
   up on scroll) → the pitch: what you get and where you might
   be today (replaced the sliding project cards) → closing card.

   Not mounted any more (files kept): SystemLayers,
   HardwareCapabilities, HardwareProjects (replaced by the
   shared ProjectShowcase). The 5-step "How a Hardware Project
   Moves Forward" process was replaced by What We Engineer.
========================================================= */

import { useRef } from "react";

import HardwareEmbeddedSystemsHero from "../../../Components/Solutions/HardwareEmbeddedSystems/HardwareEmbeddedSystemsHero/HardwareEmbeddedSystemsHero.jsx";
import OurEngineeringServices from "../../../Components/Solutions/HardwareEmbeddedSystems/OurEngineeringServices/OurEngineeringServices.jsx";
import WhyPeopleBuildWithUs from "../../../Components/Solutions/HardwareEmbeddedSystems/WhyPeopleBuildWithUs/WhyPeopleBuildWithUs.jsx";
import useScrollReveal from "../../../hooks/useScrollReveal.js";
import "../../../styles/pages/SolutionsPages.css";
import WhatWeBuild from "../../../Components/Solutions/HardwareEmbeddedSystems/WhatWeBuild/WhatWeBuild.jsx";
import StartAHardwareProject from "../../../Components/Solutions/HardwareEmbeddedSystems/StartAHardwareProject/StartAHardwareProject.jsx";

export default function HardwareEmbeddedSystemsPage() {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);

  return (
    <main ref={pageRef} className="pjsv-page pjsv-hardware">
      <HardwareEmbeddedSystemsHero />

      <WhatWeBuild />

      <OurEngineeringServices />

      <WhyPeopleBuildWithUs />

      <StartAHardwareProject />
    </main>
  );
}
