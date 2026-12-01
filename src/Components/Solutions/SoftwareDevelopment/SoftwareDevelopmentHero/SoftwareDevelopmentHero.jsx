/* =========================================================
   SOFTWARE DEVELOPMENT — "Software Development"
   This section's text and settings; the layout comes from
   Common/Sections/ServiceHero.
========================================================= */

import ServiceHero from "../../../Common/Sections/ServiceHero/ServiceHero.jsx";
import SoftwareHeroVisual from "../SoftwareHeroVisual/SoftwareHeroVisual.jsx";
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
      visual={<SoftwareHeroVisual screens={[{ image: hero.screen1, alt: hero.screen1Alt }, { image: hero.screen2, alt: hero.screen2Alt }]} />}
      className="pjsv-hero--software"
    />
  );
}
