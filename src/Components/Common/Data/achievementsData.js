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
    title: "EDII-TN Nimirnthu Nil First Prize",
    description: "Won first prize and ₹1 lakh in EDII-TN's Nimirnthu Nil programme, and were honoured by the Dindigul District Collector.",
    image: homeFeatured,
    alt: "The ProJenius team receiving the EDII-TN Nimirnthu Nil first prize from the Dindigul District Collector",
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
  { id: "award-team-recognition", category: "SIH 2024 · Hardware Winner", title: "Smart India Hackathon 2024 Hardware Winners", description: "The ProJenius team won Smart India Hackathon 2024 in the Hardware category.", alt: "The ProJenius team celebrating its Smart India Hackathon 2024 Hardware category win", src: award1, width: 1040, height: 692 },
  { id: "award-cii-connect", category: "Event Highlight", title: "At CII Connect Madurai", description: "The ProJenius team at CII Connect Madurai.", alt: "Four members of the ProJenius team at the CII Connect Madurai event", src: award2, width: 720, height: 1280 },
  { id: "award-team-honour", category: "EDII-TN Recognition", title: "EDII-TN Honours ProJenius for Product Innovation", description: "An EDII-TN government official honours the ProJenius team for its innovative product.", alt: "An EDII-TN government official presenting an award to the ProJenius team for its product innovation", src: award3, width: 900, height: 870 },
  { id: "award-student-session", category: "Startup Strategy Session", title: "Startup Strategy: Building a Startup from Idea to Launch", description: "A ProJenius session on business strategy and the practical steps to build a startup from the ground up.", alt: "A ProJenius speaker leads a campus session on business strategy and building a startup from idea to launch", src: award4, width: 1280, height: 960 },
  { id: "award-student-prize", category: "Recognition", title: "Student prize presentation", description: "A student team receiving a prize.", alt: "A student team holding a prize in front of a screen", src: award5, width: 632, height: 468 },
  { id: "award-project-review", category: "Project Showcase", title: "ProJenius-Built Project Presented to Government Jury", description: "The team presents a ProJenius-built project to a government jury and receives guidance on improving it.", alt: "The ProJenius team presents its project to a government jury for review and improvement guidance", src: award6, width: 1280, height: 712 },
  { id: "award-hardware-work", category: "Hands-on Engineering", title: "Hands-on hardware work", description: "Building and soldering electronics in the lab.", alt: "Two people soldering and testing electronics in the lab", src: award7, width: 971, height: 658 },
  { id: "award-chennai-students", category: "Robotics & IoT Workshop", title: "Hands-On Robotics & IoT Workshop at SRM Vadapalani", description: "ProJenius introduced students at SRM Vadapalani to robotics and IoT through hands-on learning and practical technology activities.", alt: "ProJenius team and students at a hands-on Robotics and IoT workshop at SRM Vadapalani, Chennai", src: award8, width: 1280, height: 963 },
  { id: "award-lab-visit", category: "Student Engagement", title: "Student Feedback & Engagement", description: "The ProJenius team connects with students, listens to their feedback and discusses their learning experience.", alt: "ProJenius team members engaging with students and listening to their feedback", src: award9, width: 720, height: 1280 },
];

/* Home's photo viewer: its four tiles first, then the About photos. */
export const ACHIEVEMENT_GALLERY = [
  ...ACHIEVEMENT_ITEMS.map((item) => ({ ...item, src: item.image })),
  ...ABOUT_AWARDS,
];
