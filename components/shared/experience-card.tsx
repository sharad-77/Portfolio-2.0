import { StatusBadge } from "@/components/shared/status-badge";
import { cn } from "@/lib/utils";
import type { Experience } from "@/types";
import { cva, type VariantProps } from "class-variance-authority";

const experienceCardVariants = cva("group relative flex gap-0.5 py-3", {
  variants: {
    layout: {
      default: "flex-col sm:flex-row sm:items-start sm:justify-between",
      compact: "flex-col",
    },
  },
  defaultVariants: {
    layout: "default",
  },
});

interface ExperienceCardProps extends VariantProps<typeof experienceCardVariants> {
  experience: Experience;
  className?: string;
}

export function ExperienceCard({ experience, layout, className }: ExperienceCardProps) {
  return (
    <div className={cn(experienceCardVariants({ layout }), className)}>
      <div className="flex flex-col gap-0.5">
        {/* Company + status */}
        <div className="flex items-center gap-1 sm:gap-2">
          <span className="text-foreground text-sm font-bold sm:text-lg">{experience.company}</span>
          {experience.isCurrent && <StatusBadge size="small" />}
        </div>
        {/* Role */}
        <span className="text-muted-foreground text-xs sm:text-sm">{experience.role}</span>
      </div>

      {/* Period + location */}
      <div
        className={cn(
          "mt-1 flex shrink-0 flex-col items-end sm:mt-0",
          layout === "default" && "text-right sm:items-end"
        )}
      >
        <span className="text-muted-foreground font-mono text-[10px] sm:text-[12px]">
          {experience.periodFull}
        </span>
        <span className="text-muted-foreground/70 font-mono text-[10px] sm:text-[12px]">
          {experience.location}
        </span>
      </div>
    </div>
  );
}
