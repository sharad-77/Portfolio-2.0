"use client";

import { FadeIn } from "@/components/animations/fade-in";
import { skillCategories } from "@/data/skills";

function SkillsSection() {
  return (
    <section>
      <FadeIn>
        <h2 className="text-foreground mb-6 text-xl font-semibold tracking-tight">Skills</h2>
      </FadeIn>

      <div className="flex flex-col gap-1">
        {skillCategories.map((item, index) => (
          <FadeIn key={item.id} delay={index * 0.06}>
            <div className="group hover:bg-accent/50 relative flex items-center justify-between rounded-lg px-3 py-3 transition-colors">
              <div className="flex items-center gap-3">
                <span className="text-muted-foreground group-hover:text-primary flex size-7 shrink-0 items-center justify-center transition-colors">
                  {item.icon}
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-foreground flex items-center gap-1.5 text-sm font-medium">
                    {item.title}
                  </span>
                  <span className="text-muted-foreground text-xs leading-relaxed">
                    {item.description}
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

export { SkillsSection };
