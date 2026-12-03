import { Bot, Car, Cpu, Droplets, Scale, TriangleAlert } from "lucide-react";

/* Each project names its own photo (src/assets/Common/Projects/), so a photo
   can never slide onto the wrong project. */
import robotCarPhoto from "../../../../assets/Common/Projects/Projects_1.webp";
import roadHazardPhoto from "../../../../assets/Common/Projects/Projects_2.webp";
import smartWastePhoto from "../../../../assets/Common/Projects/Projects_3.webp";
import roboticArmPhoto from "../../../../assets/Common/Projects/Projects_4.webp";
import edgeGatewayPhoto from "../../../../assets/Common/Projects/Projects_5.webp";

/* =============================================================================
   PROJECTS — the one list of ProJenius projects used across the site
   (Home "Our Projects", Hardware, PCB and Rapid Prototyping pages).

   PHOTOS: src/assets/Common/Projects/, imported by name above and set as
   each project's `image` (1280 × 720 px).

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

/* hidden: true = kept here but not shown anywhere until it has a real photo. */
const RAW = [
  {
    id: "road-hazard",
    title: "AI Road Hazard Detection System",
    category: "Vision AI & Safety",
    description:
      "Smart road safety system that detects hazards and accidents, triggers instant location alerts, and assists emergency response teams.",
    image: roadHazardPhoto,
    alt: "AI road hazard detection device with a camera, connected to a laptop dashboard",
    tech: ["Vision AI", "Location alerts", "Embedded"],
    services: ["hardware", "prototyping", "software"],
    Icon: TriangleAlert,
    rating: 5,
  },
  {
    id: "smart-waste",
    title: "Load Cell Weight Measurement System",
    category: "IoT & Instrumentation",
    description:
      "A load cell and HX711 amplifier measure an object's weight, with the reading displayed on an LCD.",
    image: smartWastePhoto,
    alt: "A load-cell weight measurement prototype connected to an HX711 amplifier and LCD display",
    tech: ["Load Cell", "HX711", "LCD Display"],
    services: ["hardware", "prototyping"],
    Icon: Scale,
    rating: 5,
  },
  {
    // Confirmed by the ProJenius team: eye-blink control for people with paralysis.
    id: "smart-robot-car",
    title: "Eye-Blink Controlled Assistive Robot",
    category: "Assistive Technology",
    description:
      "Built for people with paralysis: deliberate eye blinks become commands that drive the robot and switch on the light, with an LCD showing each command.",
    image: robotCarPhoto,
    alt: "Eye-blink controlled assistive robot with wheels, motor driver, sensor, LCD display and a smart bulb",
    tech: ["Eye-blink control", "Assistive tech", "Motor control"],
    services: ["hardware", "prototyping"],
    Icon: Car,
    rating: 5,
  },
  {
    // TO CONFIRM (ProJenius team): name and description written from the photo.
    id: "robotic-arm",
    title: "Pick-and-Place Robotic Arm",
    category: "Robotics & Automation",
    description:
      "A servo-driven robotic arm with a gripper that picks up and places objects, showing how motion control and automation work together.",
    image: roboticArmPhoto,
    alt: "Black servo-driven robotic arm with a gripper on a wooden base",
    tech: ["Servo control", "Robotics", "Automation"],
    services: ["hardware", "prototyping"],
    Icon: Bot,
    rating: 5,
  },
  {
    id: "industrial-telemetry",
    title: "Industrial Multi-Sensor Edge Gateway",
    category: "Embedded & Edge AI",
    description:
      // TO CONFIRM (ProJenius team): written from the CHINRASU photo.
      "Our 3D-printed CHINRASU unit uses ultrasonic sensors to read its surroundings and share live data.",
    image: edgeGatewayPhoto,
    alt: "CHINRASU, the ProJenius 3D-printed multi-sensor unit with two ultrasonic sensors",
    tech: ["Ultrasonic sensors", "Embedded control", "Cloud sync"],
    services: ["hardware", "prototyping", "pcb"],
    Icon: Cpu,
    rating: 5,
  },
  {
    id: "water-quality",
    hidden: true, // add its real photo, then remove this line
    title: "AI Water Quality Monitoring System",
    category: "IoT & Environmental AI",
    description:
      "IoT and AI-based system for monitoring water quality parameters, detecting contamination, and supporting real-time environmental telemetry.",
    image: null,
    alt: "AI water quality monitoring system",
    tech: ["Sensors", "AI", "Live dashboard"],
    services: ["hardware", "prototyping", "software"],
    Icon: Droplets,
    rating: 5,
  },
  {
    id: "follower-robot",
    hidden: true, // add its real photo, then remove this line
    title: "Autonomous Logistics Follower Robot",
    category: "Robotics & Hardware",
    description:
      "Embedded autonomous mobile robot with ultrasonic and LiDAR obstacle avoidance for industrial material transport.",
    image: null,
    alt: "Autonomous follower robot",
    tech: ["Embedded", "LiDAR", "Robotics"],
    services: ["hardware", "prototyping", "pcb"],
    Icon: Bot,
    rating: 5,
  },
];

export const PROJECTS = RAW.filter((project) => !project.hidden).map((project) => ({ confidential: false, ...project }));

/* Projects for one service page, in list order ("all" = every project). */
export const projectsFor = (service) =>
  service === "all" ? PROJECTS : PROJECTS.filter((p) => p.services.includes(service));
