/* =============================================================================
   PREVIEW / TEST DATA — fictional learner feedback for UI checks only.
   Used ONLY in local development (npm run dev) when no real course reviews
   are published. The production build never includes or shows these.
   Real reviews come from Admin → Course Reviews.
   ============================================================================= */

export const PREVIEW_REVIEWS = [
  ["Arjun Kumar", "MERN Stack Development", 5, "The MERN Stack sessions gave me a much clearer understanding of how full-stack applications are developed. I particularly enjoyed working with React and Node.js and understanding how the frontend communicates with the backend. The practical approach made the learning experience more engaging."],
  ["Priya S", "Internet of Things (IoT)", 5, "I enjoyed exploring how sensors, microcontrollers and connected devices work together. The practical demonstrations helped me understand IoT concepts beyond theory. It was especially interesting to learn how hardware and software can be integrated into real-world applications."],
  ["Karthik Raj", "Data Science", 5, "The sessions helped me understand the fundamentals of data science, including Python, data preparation and analysis. I liked the step-by-step explanations and practical examples. It gave me a better direction for continuing my learning in this field."],
  ["Divya M", "Data Analytics", 4, "I found the data analytics sessions useful and engaging. Learning how to clean, organise and interpret datasets helped me understand how data can support decision-making. The practical examples made the concepts easier to follow."],
  ["Sanjay Kumar", "Robotics & Automation", 5, "The robotics sessions introduced me to the relationship between electronics, programming and mechanical systems. I enjoyed understanding how sensors and controllers can be used to build automated systems. It encouraged me to explore more hands-on projects."],
  ["Nithya R", "Artificial Intelligence & Machine Learning", 5, "The AI and ML sessions gave me a useful introduction to intelligent systems and machine learning concepts. I appreciated the explanations of how models work and how they can be applied to practical problems. A good learning experience for beginners."],
  ["Mohammed Ashraf", "Python Programming", 4, "The Python sessions were structured and beginner-friendly. I became more comfortable with programming fundamentals, functions and problem-solving. The exercises helped me practice what I learned instead of simply memorising concepts."],
  ["Harini V", "Full Stack Web Development", 5, "I liked the way the development process was explained from the frontend to the backend. Understanding how different technologies connect to form a complete web application was especially useful. The sessions motivated me to work on my own projects."],
  ["Vignesh P", "PCB Design & Embedded Systems", 5, "The sessions helped me understand the basics of embedded systems and PCB design. Learning about components, circuit connections and microcontroller integration was interesting. I enjoyed seeing how electronic concepts can become practical prototypes."],
  ["Meena Lakshmi", "AI with IoT Applications", 5, "I found the combination of AI and IoT particularly interesting. Understanding how connected devices can collect information and how intelligent systems can process it gave me a broader perspective on emerging technologies."],
].map(([name, domain, rating, text], index) => ({ id: `preview-${index + 1}`, name, role: domain, rating, text, date: "", preview: true }));
