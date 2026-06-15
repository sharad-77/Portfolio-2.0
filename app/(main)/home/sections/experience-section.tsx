import { FadeIn } from "@/components/animations/fade-in";
import { ExperienceCard } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { EXPERIENCES } from "@/data/experiences";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const PREVIEW_COUNT = 2;

function ExperienceSection() {
  const previewExperiences = EXPERIENCES.slice(0, PREVIEW_COUNT);

  return (
    <section id="work" className="flex flex-col gap-2">
      <FadeIn>
        <h2 className="text-foreground text-xl font-semibold tracking-tight">Experience</h2>
      </FadeIn>

      <div className="flex flex-col">
        {previewExperiences.map((experience, index) => (
          <FadeIn key={experience.id} delay={index * 0.07}>
            <ExperienceCard experience={experience} />
            {index < previewExperiences.length - 1 && <div className="bg-border/40 h-px w-full" />}
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.2}>
        <Button
          variant="outline"
          size="sm"
          asChild
          className="border-border hover:border-primary/20 gap-1.5"
        >
          <Link href="/work">
            Show all work experiences
            <ArrowUpRight className="size-3.5" />
          </Link>
        </Button>
      </FadeIn>
    </section>
  );
}

export { ExperienceSection };
