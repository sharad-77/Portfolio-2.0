import type { Experience } from "@/types";

const EXPERIENCES: Experience[] = [
  {
    id: "bitnet-infotech",
    company: "BitNet InfoTech",
    role: "Full Stack Trainee",
    period: "01/2026 - Present",
    periodFull: "Feb 2026 - Present",
    location: "India (On-Site)",
    locationShort: "India",
    isCurrent: true,
    technologies: [
      {
        name: "React.js",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      { name: "Redux", iconUrl: "https://svgl.app/library/redux.svg" },
      { name: "TanStack", iconUrl: "https://svgl.app/library/reactquery.svg" },
      { name: "Node.js", iconUrl: "https://svgl.app/library/nodejs.svg" },
      { name: "PostgreSQL", iconUrl: "https://svgl.app/library/postgresql.svg" },
      { name: "Redis", iconUrl: "https://svgl.app/library/redis.svg" },
      { name: "Docker", iconUrl: "https://svgl.app/library/docker.svg" },
      {
        name: "AWS",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg",
      },
      { name: "Sentry", iconUrl: "https://svgl.app/library/sentry.svg" },
    ],
    highlights: [
      "Managing a fullstack microservice architecture project using React.js for the frontend and Node.js for the backend.",
      "Integrated PostgreSQL as the primary database alongside Redis for efficient caching.",
      "Containerized applications using Docker and deployed services on AWS (EC2, S3).",
      "Implemented state management and routing using Redux Toolkit, TanStack Query, and React Router.",
      "Utilized Sentry for real-time error tracking and performance monitoring.",
    ],
  },
  {
    id: "tech-rover",
    company: "Tech-Rover",
    role: "Frontend Developer Intern",
    period: "12/2023 - 01/2024",
    periodFull: "Dec 2023 - Jan 2024",
    location: "India (On-Site)",
    locationShort: "India",
    isCurrent: false,
    technologies: [
      { name: "HTML5", iconUrl: "https://svgl.app/library/html5.svg" },
      { name: "CSS3", iconUrl: "https://svgl.app/library/css.svg" },
      { name: "JavaScript", iconUrl: "https://svgl.app/library/javascript.svg" },
      { name: "Figma", iconUrl: "https://svgl.app/library/figma.svg" },
    ],
    highlights: [
      "Developed responsive, mobile-first user interfaces using HTML5, CSS3, and JavaScript.",
      "Translated Figma prototypes into pixel-perfect, interactive frontend components.",
      "Optimized frontend code for performance, improving page load times and overall user experience.",
    ],
  },
];

export { EXPERIENCES };
