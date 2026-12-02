import { useEffect, useRef, useState } from "react";
import {
  Target,
  GraduationCap,
  Cpu,
  Brain,
  Rocket,
  Network,
} from "lucide-react";

import "./OurStory.css";

const JOURNEY_DATA = [
  {
    year: "2023",
    title: "G-Nut Innovation Begins",
    subtitle: "From an Engineering Idea to an Innovation Project",
    description:
      "ProJenius began with G-Nut, an engineering innovation project launched in 2023. The initiative grew from an idea into a practical project, giving us an early opportunity to explore product development, test engineering concepts and consider how technology can address real-world needs. This first step laid the foundation for our continued work in innovation, experimentation and building useful engineering solutions.",
    tags: ["G-Nut Innovation", "Engineering", "Project Development"],
    icon: Target,
  },
  {
    year: "2024",
    title: "Product Development & Refinement",
    subtitle: "Developing and Improving Innovative Ideas",
    description:
      "Building on our early innovation efforts, we focused on developing and refining ideas into practical product concepts. Through engineering design, experimentation and prototyping, we worked to improve how ideas function and solve problems. This stage strengthened our product development process and gave ProJenius a clearer direction for turning early concepts into more complete and useful technology solutions.",
    tags: ["Product Development", "Prototyping", "Innovation"],
    icon: GraduationCap,
  },
  {
    year: "2025",
    title: "ProJenius Freelancing Journey",
    subtitle: "Turning Technical Skills into Client Solutions",
    description:
      "In 2025, ProJenius began its freelancing journey, applying software, hardware and engineering skills to client requirements. Working on real-world client projects helped us understand business needs, shape practical solutions and deliver technology services. This experience strengthened our ability to collaborate with clients and laid the groundwork for ProJenius's growth as a technology services company.",
    tags: ["Freelancing", "Client Projects", "Technology Services"],
    icon: Cpu,
  },
  {
    year: "2025",
    title: "Innovation & Industry Achievements",
    subtitle: "Recognizing Innovation, Ideas & Technical Excellence",
    description:
      "Alongside client work, ProJenius took part in innovation challenges, technical competitions and industry initiatives. These experiences gave our ideas opportunities to be presented, reviewed and recognized, while exposing the team to new engineering challenges. Participation strengthened our focus on practical problem-solving, technical excellence and developing innovative solutions with real-world potential.",
    tags: ["Innovation Challenges", "Recognition", "Technical Excellence"],
    icon: Brain,
  },
  {
    year: "2026",
    title: "Company Incorporation",
    subtitle: "Establishing ProJenius as a Technology Company",
    description:
      "In 2026, ProJenius Innovation Technology Private Limited was formally incorporated as a company. This milestone established a structured foundation for our work across technology services, product engineering and innovation. Building on our early G-Nut project, product development, freelancing experience and industry achievements, incorporation marked our transition into a technology company focused on delivering practical solutions and supporting new ideas.",
    tags: ["Company Incorporation", "Technology Company", "Growth"],
    icon: Rocket,
  },
  {
    year: "Jun-2026",
    title: "Building an Innovation & Technology Ecosystem",
    subtitle: "Connecting Students, Startups, Academia & Industry",
    description:
      "Our long-term vision is to build a collaborative innovation ecosystem connecting students, innovators, startups, academic institutions and industry. Through hands-on technology training, mentorship, hackathons, research collaboration, rapid prototyping and startup support, we aim to help promising ideas progress from concept validation to product development. ProJenius aspires to make technology innovation more accessible by connecting education, engineering, entrepreneurship and real-world implementation.",
    tags: [
      "Academia–Industry Collaboration",
      "Technology Incubation",
      "Innovation Ecosystem",
    ],
    icon: Network,
  },
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const JOURNEY_WORD = "Journey";

function TypedJourneyWord({ active }) {
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const reduce = prefersReducedMotion();

  useEffect(() => {
    if (!active || reduce) return undefined;

    let timer;
    if (!deleting && length < JOURNEY_WORD.length) {
      timer = window.setTimeout(() => setLength((value) => value + 1), length === 0 ? 260 : 105);
    } else if (!deleting) {
      timer = window.setTimeout(() => setDeleting(true), 1500);
    } else if (length > 0) {
      timer = window.setTimeout(() => setLength((value) => value - 1), 55);
    } else {
      timer = window.setTimeout(() => setDeleting(false), 350);
    }

    return () => window.clearTimeout(timer);
  }, [active, deleting, length, reduce]);

  const shown = reduce ? JOURNEY_WORD : JOURNEY_WORD.slice(0, length);

  return (
    <span className="journey-heading-word">
      <span className="pjds-sr-only">{" "}{JOURNEY_WORD}</span>
      <span className="journey-heading-sizer" aria-hidden="true" data-ctext={JOURNEY_WORD} />
      <span className="journey-heading-live" aria-hidden="true" data-ctext={shown}>
        {!reduce && active && <span className="journey-heading-caret" />}
      </span>
    </span>
  );
}

/* =========================================================
   JOURNEY CARD
========================================================= */

function JourneyCard({
  item,
  index,
  active,
  revealed,
  onHover,
  onLeave,
  cardRef,
}) {
  const Icon = item.icon;
  const isLeft = index % 2 === 0;

  return (
    <li
      ref={cardRef}
      className={[
        "journey-card-wrap",
        isLeft ? "journey-card-left" : "journey-card-right",
        active ? "journey-card-active" : "",
        revealed ? "journey-card-revealed" : "",
      ].join(" ")}
      data-index={index}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={onLeave}
    >
      <div className="journey-card">
        <div className="journey-card-top">
          <span className="journey-year">{item.year}</span>
        </div>

        <h3>{item.title}</h3>

        <p className="journey-subtitle">{item.subtitle}</p>

        <p className="journey-description">{item.description}</p>

        <div className="journey-tags" role="group" aria-label="Milestone themes">
          {item.tags.map((tag) => (
            <span key={tag} className="journey-tag">
              {tag}
            </span>
          ))}
        </div>

        <span className="journey-hover-line" aria-hidden="true" />
      </div>

      <div className="journey-card-connector" aria-hidden="true" />

      <div className="journey-node" aria-hidden="true">
        <Icon size={18} strokeWidth={1.9} />
      </div>
    </li>
  );
}

/* =========================================================
   OUR STORY
========================================================= */

export default function OurStory() {
  const sectionRef = useRef(null);
  const progressRef = useRef(null);
  const cardRefs = useRef([]);

  const [activeIndex, setActiveIndex] = useState(-1);
  const [revealedCards, setRevealedCards] = useState([]);
  const [titleActive, setTitleActive] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      setTitleActive(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setTitleActive(entry.isIntersecting);
    }, { threshold: 0.05 });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  /* =======================================================
     SCROLL PROGRESS
     The cyan line follows the page scroll. It is written straight to a CSS
     variable (no React state, so no re-render per frame), throttled to one
     update per animation frame, and only listens while the section is on
     screen.
  ======================================================= */

  useEffect(() => {
    const section = sectionRef.current;
    const bar = progressRef.current;

    if (!section || !bar) {
      return undefined;
    }

    let frame = 0;
    let listening = false;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const travel = Math.max(rect.height - viewportHeight * 0.32, 1);
      const progress = Math.min(1, Math.max(0, (viewportHeight * 0.58 - rect.top) / travel));
      bar.style.setProperty("--pja-story-progress", progress.toFixed(4));
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const start = () => {
      if (listening) return;
      listening = true;
      window.addEventListener("scroll", requestUpdate, { passive: true });
      window.addEventListener("resize", requestUpdate);
      requestUpdate();
    };

    const stop = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };

    if (typeof IntersectionObserver === "undefined") {
      start();
      return () => {
        stop();
        if (frame) cancelAnimationFrame(frame);
      };
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else {
        stop();
        update();
      }
    });
    observer.observe(section);

    return () => {
      observer.disconnect();
      stop();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /* =======================================================
     ACTIVE CARD OBSERVER
  ======================================================= */

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);

    if (!cards.length || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - window.innerHeight * 0.48) -
              Math.abs(b.boundingClientRect.top - window.innerHeight * 0.48)
          );

        if (visible.length) {
          setActiveIndex(Number(visible[0].target.dataset.index));
        }
      },
      {
        threshold: 0.42,
        rootMargin: "-12% 0px -38% 0px",
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  /* =======================================================
     CARD REVEAL (each card appears when you reach it, both
     scroll directions)
  ======================================================= */

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);

    if (!cards.length) {
      return undefined;
    }

    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      setRevealedCards(cards.map((_, index) => index));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);

          if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
            setRevealedCards((prev) => (prev.includes(index) ? prev : [...prev, index]));
          } else if (!entry.isIntersecting) {
            setRevealedCards((prev) => prev.filter((i) => i !== index));
          }
        });
      },
      {
        threshold: [0, 0.3],
        rootMargin: "0px 0px -8% 0px",
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <section
      ref={sectionRef}
      id="about-journey"
      className="our-journey-section"
      aria-labelledby="our-journey-title"
    >
      <div className="pjds-container">
        <header className="our-journey-header">
          <p className="pjds-eyebrow pjds-eyebrow--on-dark" data-reveal="up">Our Story</p>

          <h2 id="our-journey-title" data-reveal="up" data-reveal-delay="1">
            Our <TypedJourneyWord active={titleActive} />
          </h2>

          <span className="journey-title-bar" aria-hidden="true" data-reveal="line" data-reveal-delay="2" />

          <p data-reveal="up" data-reveal-delay="2">
            From a bold idea to a growing innovation ecosystem — every milestone has shaped who we are.
          </p>
        </header>

        <div className="journey-timeline">
          <div className="journey-axis" aria-hidden="true" />
          <div ref={progressRef} className="journey-axis-progress" aria-hidden="true" />

          <ol className="journey-items">
            {JOURNEY_DATA.map((item, index) => (
              <JourneyCard
                key={`${item.year}-${item.title}`}
                item={item}
                index={index}
                active={activeIndex === index}
                revealed={revealedCards.includes(index)}
                onHover={setActiveIndex}
                onLeave={() => setActiveIndex(-1)}
                cardRef={(node) => {
                  cardRefs.current[index] = node;
                }}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
