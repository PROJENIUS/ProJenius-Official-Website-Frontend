import PCBSectionHead from "../PCBSectionHead/PCBSectionHead.jsx";
import "./OurWorkAndEngineering.css";
import tilePhoto1 from "../../../../assets/Solutions/PCBDesignFabricationPage/OurWorkAndEngineering/OurWorkAndEngineering_1.webp";
import tilePhoto2 from "../../../../assets/Solutions/PCBDesignFabricationPage/OurWorkAndEngineering/OurWorkAndEngineering_2.webp";
import tilePhoto3 from "../../../../assets/Solutions/PCBDesignFabricationPage/OurWorkAndEngineering/OurWorkAndEngineering_3.webp";
import tilePhoto4 from "../../../../assets/Solutions/PCBDesignFabricationPage/OurWorkAndEngineering/OurWorkAndEngineering_4.webp";
import tilePhoto5 from "../../../../assets/Solutions/PCBDesignFabricationPage/OurWorkAndEngineering/OurWorkAndEngineering_5.webp";
import tilePhoto6 from "../../../../assets/Solutions/PCBDesignFabricationPage/OurWorkAndEngineering/OurWorkAndEngineering_6.webp";

/* =============================================================================
   OUR WORK & ENGINEERING — six photo tiles in a bento layout
   (wide · small · small / small · small · wide). Text sits on the photo; on
   hover the photo zooms, a cyan frame glows and the description slides up.
   Tiles rise in one by one on scroll, in both directions.

   PHOTOS: src/assets/Solutions/PCBDesignFabricationPage/OurWorkAndEngineering/
   OurWorkAndEngineering_1.webp … _6.webp, in the order of TILES.
   ============================================================================= */

const TILE_PHOTOS = [tilePhoto1, tilePhoto2, tilePhoto3, tilePhoto4, tilePhoto5, tilePhoto6];

const TILES = [
  {
    id: "custom-electronics",
    tag: "Electronics",
    title: "Custom Electronics Development",
    text: "Circuit design and hardware integration, built and tested with the team in our lab.",
    alt: "PCB layouts for an ESP32 board beside a finished, assembled circuit board",
  },
  {
    id: "hardware-engineering",
    tag: "Hardware",
    title: "Hardware Engineering",
    text: "Prototype and development work, from the first model to a working machine.",
    alt: "A machine built by ProJenius",
  },
  {
    id: "pcb-electronics",
    tag: "PCB",
    title: "PCB & Electronics",
    text: "Electronic design and implementation for real products.",
    alt: "The ProJenius IoT learning kit",
  },
  {
    id: "embedded-prototyping",
    tag: "Embedded",
    title: "Embedded Prototyping",
    text: "Controllers, sensors and firmware wired up and running on the bench.",
    alt: "A load cell setup wired to a controller and an LCD display, connected to a laptop on the bench",
  },
  {
    id: "testing-validation",
    tag: "Validation",
    title: "Testing & Validation",
    text: "Boards are tested and shown working before they are handed over.",
    alt: "Two ProJenius engineers soldering and checking a board under a magnifier",
  },
  {
    id: "engineering-lab",
    tag: "Our Lab",
    title: "Hands-On Engineering Lab",
    text: "A lab where ideas are built, tested and improved together.",
    alt: "Two students wiring an Arduino Uno on a breadboard in the ProJenius lab",
  },
].map((tile, index) => ({ ...tile, image: TILE_PHOTOS[index] }));

export default function OurWorkAndEngineering() {
  return (
    <section id="pcb-work" className="pjpcb-work" aria-labelledby="pcb-work-title">
      <div className="pjds-container">
        <PCBSectionHead
          id="pcb-work-title"
          eyebrow="Our Work & Engineering"
          title="Ideas That Take"
          typed={["Physical Form.", "Shape in Our Lab."]}
          lead="Hardware development is best shown through real boards, prototypes and engineering work."
        />

        <ul className="pjpcb-work__grid">
          {TILES.map(({ id, tag, title, text, alt, image }, index) => (
            <li
              key={id}
              className={`pjpcb-work__tile pjpcb-work__tile--${index + 1}`}
              data-reveal="up"
              data-reveal-delay={String((index % 3) + 1)}
            >
              {image && <img className="pjpcb-work__img" src={image} alt={alt} loading="eager" decoding="async" />}
              <span className="pjpcb-work__tag">{tag}</span>
              <div className="pjpcb-work__copy">
                <h3 className="pjpcb-work__name">{title}</h3>
                <p className="pjpcb-work__text">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
