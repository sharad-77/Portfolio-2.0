"use client";

import type { TechIcon } from "@/types";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

type TechIconRowProps = {
  technologies: TechIcon[];
  className?: string;
};

function TechIconRow({ technologies, className }: TechIconRowProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {technologies.map((tech) => (
        <Tooltip key={tech.name}>
          <TooltipTrigger asChild>
            <div className="group border-border bg-muted/50 hover:border-primary/30 hover:bg-accent flex size-7 cursor-default items-center justify-center rounded-md border p-1 transition-all duration-200">
              <Image
                src={tech.iconUrl}
                alt={tech.name}
                width={20}
                height={20}
                sizes="20px"
                className="size-full object-contain opacity-80 transition-opacity group-hover:opacity-100"
                unoptimized
              />
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>{tech.name}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

export { TechIconRow };
