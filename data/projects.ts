import type { Project } from "@/types";

const PROJECTS: Project[] = [
  {
    id: "turbo-doc",
    title: "Turbo-Doc",
    description:
      "SaaS platform for complex document processing and format conversion. Utilizes Monorepo architecture and Worker Threads.",
    href: "https://github.com/sharad-77/Turbo-Doc",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node",
      "Prisma",
      "Turborepo",
      "EC2",
      "S3",
    ],
    isFeatured: true,
    image: "/images/Turbo-Doc.png",
  },
  {
    id: "portfolio-website",
    title: "Portfolio",
    description:
      "Performant personal portfolio featuring smooth animations and type-safe architecture.",
    href: "https://github.com/sharad-77/Portfolio",
    technologies: ["React", "TypeScript", "Framer Motion", "Tailwind CSS", "EmailJS"],
    isFeatured: true,
    image: "/images/Portfolio.png",
  },
  {
    id: "skillbridge",
    title: "SkillBridge",
    description:
      "Collaborative learning platform for exchanging skills, collaborating on projects, and tracking certifications.",
    href: "https://github.com/sharad-77/Skill-Bridge-Web",
    technologies: ["React", "Express.js", "MongoDB", "Zustand", "Tailwind CSS", "Cloudinary"],
    isFeatured: false,
    image: "/images/Skill-Bridge.png",
  },
];

export { PROJECTS };
