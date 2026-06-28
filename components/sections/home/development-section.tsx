"use client";

import { FadeIn } from "@/components/animations/fade-in";
import { ArrowUpRight } from "@phosphor-icons/react";
import { devItems } from "@/data/development";

function DevelopmentSection() {
  return (
    <section>
      <FadeIn>
        <h2 className="text-foreground mb-6 text-xl font-semibold tracking-tight">Development</h2>
      </FadeIn>

      <div className="flex flex-col gap-1">
        {devItems.map((item, index) => (
          <FadeIn key={item.id} delay={index * 0.06}>
            <div className="group hover:bg-accent/50 relative flex items-center justify-between rounded-lg px-3 py-3 transition-colors">
              <div className="flex items-center gap-3">
                <span className="text-muted-foreground group-hover:text-primary flex size-7 shrink-0 items-center justify-center transition-colors">
                  {item.icon}
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-foreground flex items-center gap-1.5 text-sm font-medium">
                    {item.title}
                    {item.comingSoon && (
                      <span className="border-border bg-muted text-muted-foreground rounded-full border px-1.5 py-0.5 text-[10px] font-normal">
                        soon
                      </span>
                    )}
                  </span>
                  <span className="text-muted-foreground text-xs leading-relaxed">
                    {item.description}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="text-muted-foreground size-4 shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

export { DevelopmentSection };
