import { Bot, Cpu, Droplets, Recycle, TriangleAlert } from "lucide-react";

/* Covers, in the order of the list below (src/assets/Common/Projects/). */
import project1Cover from "../../../../assets/Common/Projects/Projects_1.webp";
import project2Cover from "../../../../assets/Common/Projects/Projects_2.webp";
import project3Cover from "../../../../assets/Common/Projects/Projects_3.webp";
import project4Cover from "../../../../assets/Common/Projects/Projects_4.webp";
import project5Cover from "../../../../assets/Common/Projects/Projects_5.webp";

/* =============================================================================
   PROJECTS — the one list of ProJenius projects used across the site
   (Home "Our Projects", Hardware, PCB and Rapid Prototyping pages).

   PHOTOS: src/assets/Common/Projects/Projects_1.webp … Projects_5.webp,
   one cover per project in list order (1280 × 720 px).

   FIELDS
     id           stable key for the project
     title        project name shown on the card
     confidential true → the name is hidden; the card shows `category` as
                  its title and an "NDA project" tag instead
     category     short domain label
     description  one or two sentences
     tech         short tags (taken from the description)
     services     which service pages show this project:
                  "software" | "hardware" | "pcb" | "prototyping" | "startup"
     Icon, rating used by the Home "Our Projects" section

   TO CONFIRM (ProJenius team): the `services` tags below were set from each
   project's description. Add or remove pages as needed.
   ============================================================================= */

const COVERS = [project1Cover, project2Cover, project3Cover, project4Cover, project5Cover];

const RAW = [
  {
    id: "water-quality",
    title: "AI Water Quality Monitoring System",
    category: "IoT & Environmental AI",
    description:
      "IoT and AI-based system for monitoring water quality parameters, detecting contamination, and supporting real-time environmental telemetry.",
    alt: "AI-Powered Water Health Monitoring dashboard and hardware",
    tech: ["Sensors", "AI", "Live dashboard"],
    services: ["hardware", "prototyping", "software"],
    Icon: Droplets,
    rating: 5,
  },
  {
    id: "road-hazard",
    title: "AI Road Hazard Detection System",
    category: "Vision AI & Safety",
    description:
      "Smart road safety system that detects hazards and accidents, triggers instant location alerts, and assists emergency response teams.",
    alt: "IRADERS emergency response and safety system",
    tech: ["Vision AI", "Location alerts", "Embedded"],
    services: ["hardware", "prototyping", "software"],
    Icon: TriangleAlert,
    rating: 5,
  },
  {
    id: "smart-waste",
    title: "Smart Waste Classification Unit",
    category: "IoT & Automation",
    description:
      "Automated sensor-based segregation and capacity monitoring unit to streamline waste classification and urban sustainability.",
    alt: "Smart Waste Segregation and Monitoring Unit",
    tech: ["Sensors", "Automation", "IoT"],
    services: ["hardware", "prototyping"],
    Icon: Recycle,
    rating: 5,
  },
  {
    id: "follower-robot",
    title: "Autonomous Logistics Follower Robot",
    category: "Robotics & Hardware",
    description:
      "Embedded autonomous mobile robot with ultrasonic and LiDAR obstacle avoidance for industrial material transport.",
    alt: "Autonomous Follower Robot prototype and circuit",
    tech: ["Embedded", "LiDAR", "Robotics"],
    services: ["hardware", "prototyping", "pcb"],
    Icon: Bot,
    rating: 5,
  },
  {
    id: "industrial-telemetry",
    title: "Industrial Multi-Sensor Edge Gateway",
    category: "Embedded & Edge AI",
    description:
      "High-reliability multi-sensor telemetry gateway designed for machine health diagnostics, predictive maintenance, and cloud sync.",
    alt: "Industrial multi-sensor edge gateway board",
    tech: ["Custom board", "Edge AI", "Cloud sync"],
    services: ["hardware", "prototyping", "pcb"],
    Icon: Cpu,
    rating: 5,
  },
];

export const PROJECTS = RAW.map((project, index) => ({
  confidential: false,
  ...project,
  image: COVERS[index] || null,
}));

/* Projects for one service page, in list order ("all" = every project). */
export const projectsFor = (service) =>
  service === "all" ? PROJECTS : PROJECTS.filter((p) => p.services.includes(service));
