/* =============================================================================
   ACHIEVEMENTS & RECOGNITION — DATA
   -----------------------------------------------------------------------------
   The section renders whatever is in these arrays; no layout changes are needed
   to update it.

   IMPORTANT: only add verified information. The entries below describe what
   the existing ProJenius photos show; they deliberately name no award,
   result, prize, date or figure because none is recorded in the project.
   When verified details are available (e.g. competition name, award, year),
   add them to the matching entry's title/description.

   ACHIEVEMENT_ITEMS  – Home: the four tiles (featured, wide, small, small),
                        photos in src/assets/HomePage/AchievementsAndRecognition/.
   ABOUT_AWARDS       – About: the grid of nine (photo 1 is the big one),
                        photos in src/assets/Common/Achievements/.
   ACHIEVEMENT_GALLERY – Home's viewer: its four tiles, then the About nine.
   ACHIEVEMENT_STATS  – verified figures only, e.g. { value: "12", label: "…" }.
                        The stats row is hidden while this list is empty.
   ============================================================================= */

import homeFeatured from "../../../assets/HomePage/AchievementsAndRecognition/AchievementsAndRecognition_1.webp";
import homeWide from "../../../assets/HomePage/AchievementsAndRecognition/AchievementsAndRecognition_2.webp";
import homeSmall1 from "../../../assets/HomePage/AchievementsAndRecognition/AchievementsAndRecognition_3.webp";
import homeSmall2 from "../../../assets/HomePage/AchievementsAndRecognition/AchievementsAndRecognition_4.webp";
import award1 from "../../../assets/Common/Achievements/Achievements_1.webp";
import award2 from "../../../assets/Common/Achievements/Achievements_2.webp";
import award3 from "../../../assets/Common/Achievements/Achievements_3.webp";
import award4 from "../../../assets/Common/Achievements/Achievements_4.webp";
import award5 from "../../../assets/Common/Achievements/Achievements_5.webp";
import award6 from "../../../assets/Common/Achievements/Achievements_6.webp";
import award7 from "../../../assets/Common/Achievements/Achievements_7.webp";
import award8 from "../../../assets/Common/Achievements/Achievements_8.webp";
import award9 from "../../../assets/Common/Achievements/Achievements_9.webp";

export const ACHIEVEMENT_ITEMS = [
  {
    id: "home-recognition-event",
    category: "Recognition",
    title: "Recognised at a College Event",
    description: "The ProJenius team and students receiving recognition at a college event.",
    image: homeFeatured,
    alt: "The ProJenius team and students holding an award at a college event",
  },
  {
    id: "cii-connect-madurai",
    category: "Event Highlight",
    title: "CII Connect Madurai",
    description: "On stage at CII Connect Madurai, an event on building the AI future of Tamil Nadu.",
    image: homeWide,
    alt: "Speakers on stage at the CII Connect Madurai AI event",
  },
  {
    id: "certificates-of-recognition",
    category: "Student Achievement",
    title: "Certificates of Recognition",
    description: "Students and mentors receiving certificates at ProJenius sessions.",
    image: homeSmall1,
    alt: "A collage of students receiving certificates from the ProJenius team",
  },
  {
    id: "hands-on-project-session",
    category: "Learning & Development",
    title: "Hands-On Project Session",
    description: "Students gathered around a working project during a hands-on session.",
    image: homeSmall2,
    alt: "Students watching a hands-on project demonstration in a classroom",
  },
];

export const ACHIEVEMENT_STATS = [];

/* About page: nine photos (Assets about-awards-1 … 9). Photo 1 is the big one. */
export const ABOUT_AWARDS = [
  { id: "award-team-recognition", category: "Recognition", title: "Team recognised at an innovation event", description: "Students and mentors on stage after being recognised at an innovation event.", alt: "A student team and mentors on stage holding a certificate at an innovation event", src: award1, width: 1040, height: 692 },
  { id: "award-cii-connect", category: "Event Highlight", title: "At CII Connect Madurai", description: "The ProJenius team at CII Connect Madurai.", alt: "Four members of the ProJenius team at the CII Connect Madurai event", src: award2, width: 720, height: 1280 },
  { id: "award-team-honour", category: "Recognition", title: "An honour for the ProJenius team", description: "The ProJenius team receiving an award.", alt: "Four people holding an award presented to the ProJenius team", src: award3, width: 900, height: 870 },
  { id: "award-student-session", category: "Campus Session", title: "Session with students", description: "A ProJenius session with a full room of students.", alt: "Students seated in a lecture hall during a ProJenius session", src: award4, width: 1280, height: 960 },
  { id: "award-student-prize", category: "Recognition", title: "Student prize presentation", description: "A student team receiving a prize.", alt: "A student team holding a prize in front of a screen", src: award5, width: 632, height: 468 },
  { id: "award-project-review", category: "Project Showcase", title: "Project review session", description: "A project being reviewed with the team.", alt: "Team members reviewing a project at a meeting table", src: award6, width: 1280, height: 712 },
  { id: "award-hardware-work", category: "Hands-on Engineering", title: "Hands-on hardware work", description: "Building and soldering electronics in the lab.", alt: "Two people soldering and testing electronics in the lab", src: award7, width: 971, height: 658 },
  { id: "award-chennai-students", category: "Campus Session", title: "With students in Chennai", description: "The ProJenius team with students after a session in Chennai.", alt: "The ProJenius team with a group of students after a session in Chennai", src: award8, width: 1280, height: 963 },
  { id: "award-lab-visit", category: "Campus Session", title: "Visit to a college lab", description: "The ProJenius team at a college computer lab.", alt: "Two people standing in a college computer lab", src: award9, width: 720, height: 1280 },
];

/* Home's photo viewer: its four tiles first, then the About photos. */
export const ACHIEVEMENT_GALLERY = [
  ...ACHIEVEMENT_ITEMS.map((item) => ({ ...item, src: item.image })),
  ...ABOUT_AWARDS,
];
