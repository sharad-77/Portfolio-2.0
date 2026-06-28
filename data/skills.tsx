import { Code, Database, Cloud, Wrench, Desktop } from "@phosphor-icons/react";

export const skillCategories = [
  {
    id: "languages",
    title: "Languages",
    description: "JavaScript, TypeScript, SQL, HTML5, CSS3",
    icon: <Code className="size-4" />,
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "React.js, Next.js, Vite, Tailwind CSS, Zustand, TanStack Query, Framer Motion",
    icon: <Desktop className="size-4" />,
  },
  {
    id: "backend",
    title: "Backend",
    description: "Node.js, Express.js, PostgreSQL (Prisma), MongoDB (Mongoose), EmailJS, Webhooks",
    icon: <Database className="size-4" />,
  },
  {
    id: "system-auth",
    title: "System & Auth",
    description: "Monorepo (Turborepo), Worker Threads, JWT, Better Auth, Zod",
    icon: <Wrench className="size-4" />,
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    description: "AWS (EC2, S3), Docker, Git, Vercel, Render, ESLint",
    icon: <Cloud className="size-4" />,
  },
];
