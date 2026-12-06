import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import "./OurTrainingProgram.css";

import trainingImage1 from "../../../assets/HomePage/OurTrainingProgram/OurTrainingProgram_1.webp";
import trainingImage2 from "../../../assets/HomePage/OurTrainingProgram/OurTrainingProgram_2.webp";
import trainingImage3 from "../../../assets/HomePage/OurTrainingProgram/OurTrainingProgram_3.webp";
import trainingImage4 from "../../../assets/HomePage/OurTrainingProgram/OurTrainingProgram_4.webp";
import trainingImage5 from "../../../assets/HomePage/OurTrainingProgram/OurTrainingProgram_5.webp";
import trainingImage6 from "../../../assets/HomePage/OurTrainingProgram/OurTrainingProgram_6.webp";

const PROGRAMS = [
  {
    title: "Career Guidance",
    label: "Future Ready",
    to: "/services/career-guidance#book-call",
    shape: "tall",
    image: trainingImage1,
    alt: "A ProJenius mentor speaking to a full classroom of students",
  },
  {
    title: "Technology Courses",
    label: "Skill Growth",
    to: "/services/courses#course-catalog",
    shape: "wide",
    image: trainingImage2,
    alt: "Students listening to a ProJenius session in a classroom",
  },
  {
    title: "IoT Training",
    label: "Smart Innovation",
    to: "/workshop#workshop-gallery",
    shape: "standard",
    image: trainingImage3,
    alt: "A learner joining an online ProJenius session on a laptop",
  },
  {
    title: "Industry Internships",
    label: "Real Experience",
    to: "/services/internship#internship-domains",
    shape: "standard",
    image: trainingImage4,
    alt: "Interns working on laptops and hardware with ProJenius mentors",
  },
  {
    title: "Programming Workshop",
    label: "Coding Skills",
    to: "/workshop#workshop-areas",
    shape: "wide",
    image: trainingImage5,
    alt: "Students coding together on laptops during a workshop",
  },
  {
    title: "Placement Support",
    label: "Career Launch",
    to: "/services/career-guidance#not-just-another",
    shape: "standard",
    image: trainingImage6,
    alt: "A speaker at a one-week skill development training programme",
  },
];

const TRAINING_CATEGORIES = [
  { name: "Career Development" },
  { name: "Practical Learning" },
  { name: "Hands-On Training" },
  { name: "Industry Internships" },
  { name: "Technology Workshops" },
];
const TYPE_SPEED = 72;
const DELETE_SPEED = 36;
const HOLD_AFTER_TYPING = 1500;
const PAUSE_AFTER_DELETING = 350;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function OurTrainingProgram() {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isOnScreen, setIsOnScreen] = useState(() => typeof IntersectionObserver === "undefined");
  const category = TRAINING_CATEGORIES[activeCategory];
  const [reduceMotion] = useState(prefersReducedMotion);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(([entry]) => setIsOnScreen(entry.isIntersecting));
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Type and erase one character per timeout while visible; each timeout is cleaned up.
  useEffect(() => {
    if (!isOnScreen || reduceMotion) return undefined;

    let delay;
    let advance;
    if (!isDeleting && typedLength < category.name.length) {
      delay = TYPE_SPEED;
      advance = () => setTypedLength((length) => length + 1);
    } else if (!isDeleting) {
      delay = HOLD_AFTER_TYPING;
      advance = () => setIsDeleting(true);
    } else if (typedLength > 0) {
      delay = DELETE_SPEED;
      advance = () => setTypedLength((length) => length - 1);
    } else {
      delay = PAUSE_AFTER_DELETING;
      advance = () => {
        setIsDeleting(false);
        setActiveCategory((current) => (current + 1) % TRAINING_CATEGORIES.length);
      };
    }

    const timer = window.setTimeout(advance, delay);
    return () => window.clearTimeout(timer);
  }, [isOnScreen, reduceMotion, activeCategory, category.name, isDeleting, typedLength]);

  const visiblePhrase = reduceMotion ? TRAINING_CATEGORIES[0].name : category.name.slice(0, typedLength);

  return (
    <section
      ref={sectionRef}
      id="home-training"
      className="pjh-training"
      aria-labelledby="pjh-training-title"
    >
      <div className="pjds-container">
        <header className="pjh-training__header">
          <p className="pjds-eyebrow pjds-eyebrow--on-dark pjh-training__eyebrow" data-reveal="up">
            Our Training Program
          </p>
          <h2 id="pjh-training-title" className="pjh-training__title" data-reveal="up" data-reveal-delay="1">
            <span className="pjh-training__title-static">Build Skills Through</span>
            <span className="pjds-sr-only"> Real-World Technology Programs</span>
            <span className="pjh-training__title-rotator" aria-hidden="true">
              <span className="pjh-training__title-measure" data-ctext="Technology Workshops" />
              <span className="pjh-training__title-typed" data-ctext={visiblePhrase}>
                {!reduceMotion && <span className="pjh-training__cursor" data-ctext="|" />}
              </span>
            </span>
          </h2>
          <span className="pjh-title-line" aria-hidden="true" data-reveal="line" data-reveal-delay="2" />
          <p className="pjh-training__intro" data-reveal="up" data-reveal-delay="2">
            Industry-focused programs that turn classroom knowledge into
            practical, job-ready skills.
          </p>
        </header>

        <div className="pjh-training__grid">
          {PROGRAMS.map((program, index) => (
            <Link
              key={`${program.title}-${index}`}
              to={program.to}
              className={`pjh-training__item pjh-training__item--${program.shape}`}
              data-reveal="up"
              data-reveal-delay={String(Math.min(index + 1, 6))}
              aria-label={`Explore ${program.title}`}
            >
              <span className="pjh-training__card">
                <img
                  className="pjh-training__image"
                  src={program.image}
                  alt={program.alt}
                  loading="eager"
                  decoding="async"
                  fetchPriority="low"
                />
                <span className="pjh-training__shade" aria-hidden="true" />
                <span className="pjh-training__number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="pjh-training__content">
                  <span className="pjh-training__label">{program.label}</span>
                  <span className="pjh-training__card-title">{program.title}</span>
                  <span className="pjh-training__cta">
                    Explore <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
