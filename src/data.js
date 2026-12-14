// ✏️ EDIT YOUR CONTENT HERE. No need to touch App.jsx for text changes.
import photo from "./assets/naveen.jpg"; // replace src/assets/naveen.jpg to change the photo

export const profile = {
  name: "Naveen Kumar Kolanu",
  badge: "Technical Consultant",
  role: ".NET Full Stack Developer · Scalable APIs · Microservices & Event-Driven Architecture · React/Angular · AI/ML",
  photo,
  about:
    "I’m a technical consultant with 13 years of IT experience and 10 years of experience training engineers. I design and build enterprise-grade software: secure, high-performance APIs, distributed microservices ecosystems, and modern React and Angular front ends. I also bring AI/ML into engineering workflows to automate work and create smarter products.",
};

export const stats = [
  { value: "13+", label: "Years in IT" },
  { value: "10+", label: "Years of Training" },
  { value: "Full Stack", label: ".NET · React · Angular" },
  { value: "C#", label: "Backend Development" },
  { value: "AI/ML", label: "Integrated Engineering" },
  { value: "PHP", label: "Server-Side Development" },
   { value: "SQL", label: "Database Design & Optimization" },
];

export const expertise = [
  { icon: "🏢", title: "Large-Scale Enterprise Web Applications", text: "Maintainable, well-structured applications built for complex business domains and large user bases." },
  { icon: "🔌", title: "RESTful & Event-Driven Architectures", text: "Clean API design and asynchronous, event-driven messaging that keeps services decoupled and responsive." },
  { icon: "🔐", title: "Secure Authentication & Authorization", text: "Robust identity, access control and security practices that protect users and data." },
  { icon: "⚡", title: "High-Performance APIs & Backends", text: "Fast, efficient backend platforms engineered for throughput, reliability and low latency." },
  { icon: "🌐", title: "Distributed Systems & Microservices", text: "Designing and evolving microservices ecosystems with resilience and scalability in mind." },
  { icon: "🤖", title: "AI-Integrated Solutions & Automation", text: "Practical AI/ML integration and automation platforms that turn manual effort into intelligent workflows." },
];

export const skills = [
  { group: "Backend", items: [".NET / C#", "REST APIs", "Microservices", "Event-Driven Architecture", "Distributed Systems"] },
  { group: "Frontend", items: ["React", "Angular"] },
  { group: "Architecture & Security", items: ["Enterprise System Design", "Authentication", "Authorization", "Scalable Design"] },
  { group: "AI & Automation", items: ["AI/ML", "AI-Integrated Engineering", "Automation Platforms"] },
];

export const training = {
  text: "With over 10 years of training experience, I help developers grow into confident full stack engineers, from .NET fundamentals to microservices, modern front ends and system design.",
  cards: [
    { icon: "🎓", title: "10+ Years Teaching", text: "A decade of guiding learners and teams through real-world engineering practices." },
    { icon: "🧭", title: "Consulting Mindset", text: "Combining hands-on delivery with architectural guidance for teams and organizations." },
  ],
};

// Leave a value as "" to hide that button.
export const contact = {
  email: "nkolanu@gmail.com",    // e.g. "naveen@example.com"
  linkedin: "https://www.linkedin.com/in/nkolanu", // e.g. "https://www.linkedin.com/in/your-profile"
  github: "",   // e.g. "https://github.com/your-username"
};
