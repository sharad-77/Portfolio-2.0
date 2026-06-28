import { FadeIn } from "@/components/animations/fade-in";
import { StatusBadge } from "@/components/shared";
import { TechIconRow } from "@/components/shared/tech-icon-row";
import type { Experience } from "@/types";
import { cn } from "@/lib/utils";

type WorkEntryProps = {
  experience: Experience;
  isLast: boolean;
};

function WorkEntry({ experience, isLast }: WorkEntryProps) {
  return (
    <FadeIn>
      <article className={cn("py-8", !isLast && "border-border/50 border-b")}>
        {/* Header row */}
        <div className="flex-rowitems-start flex justify-between gap-1">
          <div className="flex flex-col sm:gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-foreground text-base font-semibold">{experience.company}</h2>
              {experience.isCurrent && <StatusBadge size="responsive" className="mt-1.5" />}
            </div>
            <p className="text-muted-foreground text-sm">{experience.role}</p>
          </div>
          <div className="mt-1 flex shrink-0 flex-col sm:mt-0 sm:items-end sm:text-right">
            <span className="text-muted-foreground font-mono text-[9px]">
              {experience.periodFull}
            </span>
            <span className="text-muted-foreground/60 font-mono text-[9px]">
              {experience.location}
            </span>
          </div>
        </div>

        {/* Tech icons */}
        {experience.technologies.length > 0 && (
          <div className="mt-4">
            <p className="text-muted-foreground mb-2 text-[11px] font-semibold tracking-widest uppercase">
              Technologies &amp; Tools
            </p>
            <TechIconRow technologies={experience.technologies} />
          </div>
        )}

        {/* Highlights */}
        {experience.highlights.length > 0 && (
          <div className="mt-4">
            <p className="text-muted-foreground mb-2 text-[11px] font-semibold tracking-widest uppercase">
              What I&apos;ve done
            </p>
            <ul className="flex flex-col gap-1.5">
              {experience.highlights.map((highlight, index) => (
                <li
                  key={index}
                  className="text-muted-foreground flex gap-2 text-sm leading-relaxed"
                >
                  <span className="bg-muted-foreground/40 mt-1.5 size-1 shrink-0 rounded-full" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </FadeIn>
  );
}

export { WorkEntry };
