import { Clock, Cpu, Printer, Router, Users, Wrench } from "lucide-react";

import facilityPhoto1 from "../../../../assets/Common/IncubationFacilities/IncubationFacilities_1.webp";
import facilityPhoto2 from "../../../../assets/Common/IncubationFacilities/IncubationFacilities_2.webp";
import facilityPhoto3 from "../../../../assets/Common/IncubationFacilities/IncubationFacilities_3.webp";
import facilityPhoto4 from "../../../../assets/Common/IncubationFacilities/IncubationFacilities_4.webp";
import facilityPhoto5 from "../../../../assets/Common/IncubationFacilities/IncubationFacilities_5.webp";
import facilityPhoto6 from "../../../../assets/Common/IncubationFacilities/IncubationFacilities_6.webp";

/* =============================================================================
   INCUBATE AT PROJENIUS — all page content in one place.

   FACILITY PHOTOS: src/assets/Common/IncubationFacilities/
     IncubationFacilities_1.webp … _6.webp, in the order of FACILITIES.

   APPLICATION QUESTIONS: edit QUESTIONS below (add, remove, reword).
     type      text | email | tel | textarea | select | radio | checkbox
     required  true → must be answered before sending
     options   for select / radio / checkbox
     The answers are sent as a "startup" enquiry from the page
     "incubate-apply". `stage` and `needs` map to the enquiry's required
     stage / support fields; the long answers form its message.
   ============================================================================= */

const FACILITY_PHOTOS = [facilityPhoto1, facilityPhoto2, facilityPhoto3, facilityPhoto4, facilityPhoto5, facilityPhoto6];

/* Incubation is free. Optional seats, training and services are charged separately. */
export const PRICING = {
  steps: [
    { label: "Incubation", value: "Free", text: "There is no charge to join the incubation programme." },
    { label: "Training", value: "Paid", text: "Training programmes are charged separately." },
    { label: "Optional services", value: "As selected", text: "Reserved seats, lab access and other requested services are charged separately." },
  ],
};

export const FACILITIES = [
  { id: "workspace", Icon: Users, title: "Workspace & Seats", text: "A desk for you and your team in a shared work area, so you can build every day." },
  { id: "access-24-7", Icon: Clock, title: "24/7 Access", text: "Work any time. Round-the-clock access is for incubated teams with a seat, as per the incubation rules." },
  { id: "soldering", Icon: Cpu, title: "Soldering Stations", text: "Build, fix and test your circuits right where you work." },
  { id: "3d-printing", Icon: Printer, title: "3D Printers", text: "Print enclosures, parts and quick prototypes in the lab." },
  { id: "tools", Icon: Wrench, title: "Lab Tools", text: "Tools and test equipment to assemble and debug your hardware." },
  { id: "network", Icon: Router, title: "Network & Internet", text: "Reliable internet and network for your development and testing." },
].map((facility, index) => ({ ...facility, image: FACILITY_PHOTOS[index] }));

/* Placeholder questions — the ProJenius team will refine these. */
export const QUESTION_GROUPS = [
  {
    title: "About You",
    questions: [
      { id: "name", label: "Full name", type: "text", required: true, autoComplete: "name" },
      { id: "email", label: "Email address", type: "email", required: true, autoComplete: "email" },
      { id: "phone", label: "Phone / WhatsApp number", type: "tel", required: true, autoComplete: "tel" },
      { id: "city", label: "City", type: "text", autoComplete: "address-level2" },
      { id: "organisation", label: "College, company or organisation", type: "text", autoComplete: "organization" },
      {
        id: "teamSize",
        label: "How many people are in your team?",
        type: "select",
        required: true,
        options: ["Just me", "2–3 people", "4–5 people", "6 or more"],
      },
      { id: "teamSkills", label: "What are your team's roles and skills?", type: "textarea", rows: 2 },
    ],
  },
  {
    title: "Your Idea",
    questions: [
      { id: "startupName", label: "Startup or project name", type: "text", required: true },
      { id: "problem", label: "What problem are you solving?", type: "textarea", required: true, rows: 3 },
      { id: "solution", label: "Describe your solution in a few lines", type: "textarea", required: true, rows: 3 },
      { id: "users", label: "Who are your target users or customers?", type: "textarea", rows: 2 },
      {
        id: "stage",
        label: "What stage are you at?",
        type: "select",
        required: true,
        options: ["Just an idea", "Research / validation", "Prototype", "MVP", "Early customers"],
      },
      {
        id: "domain",
        label: "Which area does your product fall under?",
        type: "radio",
        required: true,
        options: ["Hardware / IoT", "Software / AI", "Hardware + Software", "Other"],
      },
      {
        id: "registered",
        label: "Is your startup registered?",
        type: "radio",
        options: ["Not yet", "Proprietorship / Partnership", "LLP", "Private Limited", "Other"],
      },
    ],
  },
  {
    title: "What You Need",
    questions: [
      {
        id: "needs",
        label: "What do you need from ProJenius?",
        hint: "Choose all that apply.",
        type: "checkbox",
        required: true,
        options: [
          "Workspace / seat",
          "24/7 access",
          "Soldering station",
          "3D printing",
          "Lab tools",
          "Mentoring",
          "Networking & connections",
          "Field visits",
          "Prototyping",
          "PCB design",
          "Software development",
        ],
      },
      { id: "seats", label: "How many seats do you need?", type: "select", required: true, options: ["1", "2–3", "4–5", "6 or more"] },
      {
        id: "startWhen",
        label: "When would you like to start?",
        type: "select",
        required: true,
        options: ["Immediately", "Within a month", "In 1–3 months", "Not sure yet"],
      },
      {
        id: "duration",
        label: "How long do you plan to incubate?",
        type: "select",
        options: ["3 months", "6 months", "12 months", "Not sure yet"],
      },
      {
        id: "funding",
        label: "How is your startup funded so far?",
        type: "select",
        options: ["Self-funded", "Grant", "Angel / investor", "No funding yet"],
      },
      {
        id: "heardFrom",
        label: "How did you hear about ProJenius?",
        type: "select",
        options: ["Social media", "Friend / referral", "Event or workshop", "College", "Google search", "Other"],
      },
    ],
  },
];

export const QUESTIONS = QUESTION_GROUPS.flatMap((group) => group.questions);
