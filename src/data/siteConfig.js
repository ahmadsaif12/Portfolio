import cvPdf from "../Assets/Saif_Ahmad_CV.pdf";

/**
 * Single source of truth for personal / contact content.
 * Edit this file to update the hero, about, contact section and footer.
 */
export const SITE = {
  name: "Saif Ahmad",
  firstName: "Saif",
  lastName: "Ahmad",
  // Shown in the hero after "I Am"
  headline: "Backend Developer building scalable APIs & modern web apps",
  roles: [
    "Backend Developer",
    "MERN Stack Developer",
    "Node.js & Django REST APIs",
    "Docker • Kubernetes • CI/CD",
    "Freelancer",
  ],
  email: "ahmads87237@gmail",
  phoneDisplay: "+977 9811763721",
  phoneHref: "+9779811763721",
  whatsapp:
    "https://wa.me/9779811763721?text=Hi%20Saif%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.",
  location: "Nepal",
  availability: "Available for freelance & full-time opportunities",
  githubUsername: "ahmadsaif12",
  github: "https://github.com/ahmadsaif12",
  linkedin: "https://www.linkedin.com/in/saif-ahmad-32b202241",
  instagram: "https://www.instagram.com/saifahmad976",
  cv: cvPdf,
  about:
    "Backend Developer based in Nepal, specializing in designing and developing high-performance REST APIs and distributed systems. Proficient in Python, Django and Node.js, with hands-on experience in Docker, Kubernetes, AWS and CI/CD workflows. Currently contributing at Arcodify Agency — building and delivering multiple backend projects in production, deepening skills in Redis caching and cloud deployment.",
  info: [
    { label: "Name", value: "Saif Ahmad" },
    { label: "Phone", value: "+977 9811763721", href: "tel:+9779811763721" },
    { label: "Email", value: "ahmads87237@gmail", href: "mailto:ahmads87237@gmail" },
    { label: "Location", value: "Nepal" },
    { label: "Availability", value: "Open to work" },
  ],
};

/** Skills shown as animated progress bars (About section, template style). */
export const SKILL_BARS = [
  { label: "Backend Development — Node.js / Express", percent: 90 },
  { label: "Python, Django & Django REST Framework", percent: 86 },
  { label: "REST API Design & System Design", percent: 88 },
  { label: "Docker, Kubernetes & CI/CD Pipelines", percent: 84 },
  { label: "MongoDB, PostgreSQL & Redis", percent: 85 },
  { label: "React.js & Next.js", percent: 80 },
  { label: "AWS & Cloud Deployment", percent: 75 },
];

/** Experience cards (template-style resume grid). */
export const EXPERIENCE = [
  {
    company: "Arcodify Agency",
    role: "Backend Developer",
    period: "Present",
    description:
      "Building and delivering production backend systems — REST APIs, caching with Redis and cloud deployment. Contributing to multiple client and internal projects end to end.",
    tags: ["Node.js", "Django", "Redis", "AWS", "Docker"],
  },
  {
    company: "Freelance & Open Source",
    role: "Full-Stack (MERN) Developer",
    period: "Ongoing",
    description:
      "Designing and shipping full-stack web applications — e-commerce, learning management, and internal portals — from API design to deployment on modern hosting.",
    tags: ["React", "Next.js", "MongoDB", "CI/CD", "Vercel"],
  },
];
