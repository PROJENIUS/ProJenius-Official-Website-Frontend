/* =============================================================================
   PAGE HEROES — BUILT-IN CONTENT
   -----------------------------------------------------------------------------
   What each editable page hero shows until something is saved in
   Admin → Page Heroes, and whenever the API is unavailable. Field names and
   shapes match projenius-backend src/modules/pageheroes/pageHero.schemas.js
   (test/pageHeroes.test.js checks the website side). Images are imported
   files from each page's folder in src/assets/.
   ============================================================================= */

import { contactLink } from "../Components/Common/serviceLinks.js";

/* Each page's built-in photos live in that page's own assets folder. */
import aboutHero1 from "../assets/AboutPage/AboutHero/AboutHero_1.webp";
import aboutHero2 from "../assets/AboutPage/AboutHero/AboutHero_2.webp";
import aboutHero3 from "../assets/AboutPage/AboutHero/AboutHero_3.webp";
import aboutHero4 from "../assets/AboutPage/AboutHero/AboutHero_4.webp";
import aboutHero5 from "../assets/AboutPage/AboutHero/AboutHero_5.webp";
import softwareHero1 from "../assets/Solutions/SoftwareDevelopmentPage/SoftwareDevelopmentHero/SoftwareDevelopmentHero_1.webp";
import softwareHero2 from "../assets/Solutions/SoftwareDevelopmentPage/SoftwareDevelopmentHero/SoftwareDevelopmentHero_2.webp";
import softwareHero3 from "../assets/Solutions/SoftwareDevelopmentPage/SoftwareDevelopmentHero/SoftwareDevelopmentHero_3.webp";
import pcbHero1 from "../assets/Solutions/PCBDesignFabricationPage/PCBDesignFabricationHero/PCBDesignFabricationHero_1.webp";
import coursesHero1 from "../assets/Learning/CoursesPage/CoursesHero/CoursesHero_1.webp";
import coursesHero2 from "../assets/Learning/CoursesPage/CoursesHero/CoursesHero_2.webp";
import coursesHero3 from "../assets/Learning/CoursesPage/CoursesHero/CoursesHero_3.webp";
import workshopsHero1 from "../assets/Learning/WorkshopsPage/WorkshopsHero/WorkshopsHero_1.webp";
import workshopsHero2 from "../assets/Learning/WorkshopsPage/WorkshopsHero/WorkshopsHero_2.webp";
import workshopsHero3 from "../assets/Learning/WorkshopsPage/WorkshopsHero/WorkshopsHero_3.webp";

const coursePhotos = [
  { image: coursesHero1, alt: "Students working on a hands-on build with the ProJenius team" },
  { image: coursesHero2, alt: "A learner presenting during a ProJenius session" },
  { image: coursesHero3, alt: "Students learning in a ProJenius classroom session" },
];

const workshopPhotos = [
  { image: workshopsHero1, alt: "Students working on computers with ProJenius mentors at a workshop" },
  { image: workshopsHero2, alt: "Students at computers in a college lab during a workshop" },
  { image: workshopsHero3, alt: "A ProJenius workshop session in a college hall" },
];

const threePhotos = (photos) => ({
  photo1: photos[0].image, photo1Alt: photos[0].alt,
  photo2: photos[1].image, photo2Alt: photos[1].alt,
  photo3: photos[2].image, photo3Alt: photos[2].alt,
});

export const HERO_DEFAULTS = {
  about: {
    eyebrow: "",
    title: "Technology. Innovation.",
    accent: ["Real-World Impact.", "Built in Madurai."],
    description: "A multidisciplinary organization in Madurai, bringing technology, learning and innovation together.",
    primary: { label: "Talk to Our Team", to: "/contact" },
    secondary: { label: "Our Journey", to: "#about-journey" },
    cards: [
      { image: aboutHero1, alt: "ProJenius founders on stage at the CII Connect Madurai AI event", category: "Industry Keynote", title: "CII Connect Madurai AI Summit" },
      { image: aboutHero2, alt: "Students soldering and building electronics with the ProJenius team", category: "Hands-on Engineering", title: "Minds Building Solutions" },
      { image: aboutHero3, alt: "Students working on laptops in a ProJenius lab session", category: "Learning Lab", title: "Hands-On Learning Sessions" },
      { image: aboutHero4, alt: "ProJenius founders receiving awards for innovation and entrepreneurship", category: "Recognition", title: "Founders Honoured for Innovation" },
      { image: aboutHero5, alt: "Students and mentors receiving recognition at a science and innovation event", category: "Recognition", title: "Science & Innovation Honours" },
    ],
  },

  "software-development": {
    eyebrow: "Software Development",
    title: "Software That Moves",
    phrases: ["Your Business Forward", "Ideas Into Products"],
    description: "We design and build websites, web and mobile applications, SaaS platforms, AI solutions and automation tools around what your business actually needs.",
    primary: { label: "Discuss Your Project", to: contactLink("development", "software-development") },
    secondary: { label: "Explore Our Capabilities", to: "#pj-development-build" },
    backdrop: softwareHero1,
    screen1: softwareHero2,
    screen1Alt: "Screenshot of the PSNA Technology Foundation website",
    screen2: softwareHero3,
    screen2Alt: "Screenshot of the TEXX clothing shop website",
  },

  "pcb-design-fabrication": {
    kicker: "PCB Design & Fabrication",
    title: "From Circuit Ideas to",
    typed: ["Physical Reality.", "Working Hardware."],
    description: "Thoughtful circuit design and precise layout. Our manufacturing partner makes your board, one or as many as you need; we test it, demo it and hand it over.",
    primary: { label: "Start Your PCB Project", to: contactLink("development", "pcb-design-fabrication") },
    secondary: { label: "Explore Capabilities", to: "#pcb-build" },
    tags: ["PCB Design", "Prototyping", "Fabrication"],
    photo: pcbHero1,
    photoAlt: "PCB layouts for an ESP32 board beside a finished, assembled circuit board",
    badgeKicker: "Engineering the next generation",
    badgeTitle: "Hardware Innovation by ProJenius",
    steps: [
      { label: "Design", text: "Schematic & PCB Layout" },
      { label: "Development", text: "Prototype Engineering" },
      { label: "Fabrication", text: "Partner Manufacturing" },
      { label: "Support", text: "Testing, Demo & Handover" },
    ],
  },

  courses: {
    eyebrow: "Courses & Learning",
    title: "Learn. Build. Grow With",
    phrases: ["Real-World Skills.", "Live Classes.", "Practical Projects."],
    lead: "Practical courses designed by ProJenius to help students and professionals learn modern technologies, build real projects and become career ready.",
    ...threePhotos(coursePhotos),
    steps: [
      { title: "Choose a course", text: "Pick the track that matches your goal." },
      { title: "Learn in live classes", text: "Sessions with the ProJenius team." },
      { title: "Build real projects", text: "Practical work in every module." },
      { title: "Show what you built", text: "Projects you can present." },
    ],
  },

  "career-guidance": {
    eyebrow: "Career Guidance",
    title: "Build Your Tech Career",
    phrases: ["With a Clear Roadmap.", "With a Mentor.", "With Confidence."],
    lead: "Get practical guidance, skill recommendations and career preparation from a mentor, so you move confidently toward your technology career.",
    primaryLabel: "Book a ₹199 Mentor Call",
    facts: ["30-minute 1:1 call", "Fully refundable", "For students & freshers"],
  },

  workshops: {
    eyebrow: "Workshops & Training",
    title: "Workshops That Go",
    phrases: ["Beyond the Classroom.", "Hands-On.", "Into Real Projects."],
    lead: "Hands-on technology workshops designed to help students explore, experiment, build and experience emerging technologies through practical learning.",
    primary: { label: "Plan a Workshop", to: "/contact?type=workshop" },
    ...threePhotos(workshopPhotos),
    floats: [
      { title: "Hands-on sessions", text: "Students build, not just listen" },
      { title: "Customized topics", text: "Shaped around your students" },
      { title: "For colleges & clubs", text: "Departments, clubs, institutions" },
    ],
  },

  products: {
    eyebrow: "Products & Innovations",
    title: "Products Engineered for",
    phrases: ["Real-World Problems.", "Smarter Farming.", "Hands-On Learning."],
    lead: "Products designed and built by ProJenius, from the first idea to a working product people use. Have an idea of your own? We build those too.",
    primaryLabel: "Explore Products",
    secondaryLabel: "Build Your Own Product",
    facts: ["Idea to plan", "Hardware + software", "Ready to use"],
  },

  "news-insights": {
    eyebrow: "News & Insights",
    title: "Stories and Ideas",
    phrases: ["From the ProJenius Lab.", "From Our Team.", "Worth Reading."],
    lead: "Company news, project updates and practical insights on technology, products and building ideas into reality.",
  },

};

/* One typed phrase shows as fixed blue text, as before; two or more type. */
export const accentProp = (phrases) => (phrases.length === 1 ? phrases[0] : phrases);
