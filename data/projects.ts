import type { Project } from "@/types";

const PROJECTS: Project[] = [
  {
    id: "eventmesh",
    title: "EventMesh",
    description:
      "Event-driven microservices platform built with Go and Apache Kafka. Implements saga pattern for distributed transactions, dead-letter queues for fault tolerance, and a custom schema registry for message validation.",
    href: "https://github.com/sharad-77",
    technologies: ["Go", "Kafka", "Docker", "PostgreSQL", "gRPC"],
    isFeatured: true,
  },
  {
    id: "distrocache",
    title: "DistroCache",
    description:
      "Distributed in-memory caching layer with consistent hashing for node routing. Implements LRU eviction, replication factor config, and a gossip-based failure detection protocol for high availability.",
    href: "https://github.com/sharad-77",
    technologies: ["Go", "Redis", "Docker", "Kubernetes"],
    isFeatured: true,
  },
  {
    id: "api-gateway",
    title: "µGateway",
    description:
      "Lightweight API gateway with request routing, rate limiting (token bucket algorithm), JWT auth middleware, and structured logging. Built as a reverse proxy in front of internal microservices.",
    href: "https://github.com/sharad-77",
    technologies: ["Go", "Docker", "Redis", "Nginx"],
    isFeatured: false,
  },
  {
    id: "portfolio",
    title: "Portfolio 2.0",
    description:
      "This site — a performant personal portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4. Features dual-theme, command palette, smooth animations, and a 100 Lighthouse score.",
    href: "https://github.com/sharad-77/Portfolio-2.0",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    isFeatured: false,
  },
];

export { PROJECTS };
