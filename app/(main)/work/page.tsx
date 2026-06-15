import { FadeIn } from "@/components/animations/fade-in";
import { QuoteSection } from "@/app/(main)/home/sections";
import { EXPERIENCES } from "@/data/experiences";
import type { Metadata } from "next";
import { WorkEntry } from "./sections/work-entry";

export const metadata: Metadata = {
  title: "Work Experience — Chavda Sharad",
  description:
    "My work experiences across different companies and roles, focused on backend engineering, microservices, and distributed systems.",
};

export default function WorkPage() {
  return (
    <div className="flex flex-col">
      <FadeIn className="py-8">
        <h1 className="text-foreground text-2xl font-bold tracking-tight">Work Experience</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          My work experiences across different companies and roles.
        </p>
      </FadeIn>

      <div className="border-border/50 border-t">
        {EXPERIENCES.map((experience, index) => (
          <WorkEntry
            key={experience.id}
            experience={experience}
            isLast={index === EXPERIENCES.length - 1}
          />
        ))}
      </div>

      <QuoteSection />
    </div>
  );
}
