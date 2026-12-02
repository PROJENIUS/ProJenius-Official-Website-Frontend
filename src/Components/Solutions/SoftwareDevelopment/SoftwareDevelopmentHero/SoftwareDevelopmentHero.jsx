/* =========================================================
   SOFTWARE DEVELOPMENT — "Software Development"
   This section's text and settings; the layout comes from
   Common/Sections/ServiceHero.
========================================================= */

import ServiceHero from "../../../Common/Sections/ServiceHero/ServiceHero.jsx";
/* Option C: animated "code → live product" visual. The earlier screenshot
   visual (../SoftwareHeroVisual) is kept for the laptop + phone option. */
import SoftwareBuildVisual from "../SoftwareBuildVisual/SoftwareBuildVisual.jsx";
import usePageHero from "../../../../pageHeroes/usePageHero.js";
import { HERO_DEFAULTS } from "../../../../pageHeroes/heroDefaults.js";

/* Content and photos: Admin → Page Heroes → Software Development
   (built-in: src/pageHeroes/heroDefaults.js). */

export default function SoftwareDevelopmentHero() {
  const hero = usePageHero("software-development", HERO_DEFAULTS["software-development"]);
  return (
    <ServiceHero
      id="software-hero-title"
      eyebrow={hero.eyebrow}
      title={hero.title}
      phrases={hero.phrases}
      description={hero.description}
      primary={hero.primary}
      secondary={hero.secondary}
      backdrop={hero.backdrop}
      visual={<SoftwareBuildVisual />}
      className="pjsv-hero--software"
    />
  );
}
