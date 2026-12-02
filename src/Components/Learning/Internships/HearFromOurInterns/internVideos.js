/* =============================================================================
   INTERN VIDEO REVIEWS — "Hear From Our Interns" on the Internship page.
   -----------------------------------------------------------------------------
   The videos play on the page (muted, looping, sliding), so each entry needs
   its MP4 file. Put the compressed files in
     src/assets/Learning/InternshipsPage/HearFromOurInterns/HearFromOurInterns_<n>.mp4
   (+ a poster image HearFromOurInterns_<n>.webp), import them at the top of
   this file and set `file` and `poster`.

     file       imported MP4                       (required to show the card)
     poster     imported first-frame image         (recommended)
     domain     internship domain shown on the card (required)
     name       the student's name, if they agreed (optional — empty shows
                                                     "ProJenius Intern")
     instagram  reel code, adds "Watch on Instagram" (optional)

   Entries without a file are not shown. The live site hides the section
   until at least one file is added.
   ============================================================================= */

export const INTERN_VIDEOS = [
  { instagram: "DYlqdXYPYxR", domain: "Innovation Project", name: "", quote: "From idea to execution: building, learning and creating with technology and teamwork." },
  { instagram: "DYoxJCGvSfn", domain: "Visual Media Editing", name: "", quote: "Learning by doing: editing styles, creativity and real industry knowledge." },
  { instagram: "DZmsBdmP-s2", domain: "Full Stack Development", name: "", quote: "Friendly mentors, a supportive team and a learning-focused environment." },
  { instagram: "DZzlt_tSoXA", domain: "Internship Experience", name: "", quote: "New skills and growing confidence at every step of the learning journey." },
  { instagram: "DZ1g7ahPhOX", domain: "Internship Experience", name: "", quote: "Friendly mentors, hands-on learning and a supportive environment." },
  { instagram: "DaK-nYiPUmW", domain: "Cyber Security", name: "", quote: "Building real-world security skills, confidence and industry readiness." },
  { instagram: "DaMpA3ryz6j", domain: "Embedded Systems Project", name: "", quote: "A student project with an ultrasonic sensor and LCD display." },
  { instagram: "DaXojs4Pcva", domain: "Internship Experience", name: "", quote: "Practical skills, confidence and one step closer to a dream career." },
  { instagram: "DafQVLBy2NS", domain: "Internship Experience", name: "", quote: "From learning the basics to building real-world projects." },
  { instagram: "Dah1IgeSe9k", domain: "Full Stack Development", name: "", quote: "Learning beyond theory, one project at a time, to become industry-ready." },
  { instagram: "DakZ_ehSmpe", domain: "Web Development", name: "", quote: "From the first lines of code to real-world web applications." },
  { instagram: "DapjgPYyme6", domain: "IoT", name: "", quote: "Sensors, microcontrollers and real-world automation projects." },
  { instagram: "DasIXlLS4Fm", domain: "Full Stack Development", name: "", quote: "Hands-on experience on a live project, frontend and backend." },
  { instagram: "Daz5aEZPi0I", domain: "Web Development & Data Science", name: "", quote: "Clean code and insights from data, solving real-world problems." },
];
