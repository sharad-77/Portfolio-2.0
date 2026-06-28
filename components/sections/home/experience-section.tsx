"use client";

import { FadeIn } from "@/components/animations/fade-in";
import { ExperienceCard } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { EXPERIENCES } from "@/data/experiences";
import Link from "next/link";

const PREVIEW_COUNT = 2;

function ExperienceSection() {
  const previewExperiences = EXPERIENCES.slice(0, PREVIEW_COUNT);

  return (
    <section id="work" className="flex flex-col">
      <FadeIn>
        <h2 className="text-foreground text-xl font-bold tracking-tight">Experience</h2>
      </FadeIn>

      <div className="flex flex-col">
        {previewExperiences.map((experience, index) => (
          <FadeIn key={experience.id} delay={index * 0.07}>
            <ExperienceCard experience={experience} className="flex flex-row justify-between" />
            {index < previewExperiences.length - 1 && <div className="h-px w-full" />}
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.2} className="mt-5 flex items-center justify-center">
        <Button
          variant="outline"
          size="sm"
          asChild
          className="border-border hover:border-primary/20 gap-1.5 text-sm"
        >
          <Link href="/work">Show all work experiences</Link>
        </Button>
      </FadeIn>
    </section>
  );
}

export { ExperienceSection };
