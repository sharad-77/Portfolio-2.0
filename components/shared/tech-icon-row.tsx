"use client";

import type { TechIcon } from "@/types";
import Image from "next/image";
import { cn } from "@/lib/utils";

type TechIconRowProps = {
  technologies: TechIcon[];
  className?: string;
};

function TechIconRow({ technologies, className }: TechIconRowProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {technologies.map((tech) => (
        <div
          key={tech.name}
          className="group border-border bg-muted/50 text-foreground hover:border-border hover:bg-muted focus-visible:ring-ring inline-flex items-center gap-0 rounded-md border border-dashed px-2 py-1 text-sm font-medium transition-all duration-300 ease-out outline-none hover:scale-[1.03] hover:gap-1.5 hover:shadow-sm hover:delay-0 focus-visible:gap-1.5 focus-visible:ring-2 focus-visible:ring-offset-2"
        >
          <span className="size-4 shrink-0 [&_img]:size-4">
            <Image
              src={tech.iconUrl}
              alt={tech.name}
              width={16}
              height={16}
              className="object-contain"
              unoptimized
            />
          </span>
          <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-out group-hover:max-w-32 group-hover:opacity-100 group-hover:delay-0 group-focus-visible:max-w-32 group-focus-visible:opacity-100 group-focus-visible:delay-0">
            {tech.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export { TechIconRow };
