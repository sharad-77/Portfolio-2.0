import type { Experience } from "@/types";

// All icon URLs sourced from https://svgl.app/
const EXPERIENCES: Experience[] = [
  {
    id: "bitnet-infotech",
    company: "BitNet Infotech",
    role: "Software Engineer Trainee",
    period: "Jan 25 – Present",
    periodFull: "January 2025 – Present",
    location: "India (On-Site)",
    locationShort: "India",
    isCurrent: true,
    technologies: [
      {
        name: "Go",
        iconUrl: "https://svgl.app/library/golang.svg",
      },
      {
        name: "Docker",
        iconUrl: "https://svgl.app/library/docker.svg",
      },
      {
        name: "PostgreSQL",
        iconUrl: "https://svgl.app/library/postgresql.svg",
      },
      {
        name: "Redis",
        iconUrl: "https://svgl.app/library/redis.svg",
      },
      {
        name: "Kubernetes",
        iconUrl: "https://svgl.app/library/kubernetes.svg",
      },
      {
        name: "Git",
        iconUrl: "https://svgl.app/library/git.svg",
      },
      {
        name: "TypeScript",
        iconUrl: "https://svgl.app/library/typescript.svg",
      },
    ],
    highlights: [
      "Architected and implemented microservices communication backbone using gRPC and Protocol Buffers, reducing inter-service latency by 40%.",
      "Designed and deployed an event-driven pipeline with Apache Kafka handling 50k+ messages/day for real-time data ingestion workflows.",
      "Containerized 8 backend services using Docker and orchestrated deployments with Kubernetes, enabling zero-downtime rolling updates.",
      "Contributed to a distributed caching layer backed by Redis Cluster, improving API response times from ~300ms to ~40ms on hot paths.",
      "Implemented JWT-based authentication and RBAC middleware in Go, securing all internal microservice endpoints.",
      "Set up CI/CD pipelines with GitHub Actions, automating build, test, and deployment stages across staging and production environments.",
    ],
  },
];

export { EXPERIENCES };
