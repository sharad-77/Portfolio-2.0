"use client";

import { FadeIn } from "@/components/animations/fade-in";
import { Badge } from "@/components/ui/badge";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { QuoteSection } from "@/components/sections/home";
import { ArrowUpRight } from "@phosphor-icons/react";
import { PROJECTS } from "@/data/projects";

function ProjectsPage() {
  return (
    <div className="flex flex-col">
      <FadeIn className="py-2 sm:py-8">
        <h1 className="text-foreground text-2xl font-bold tracking-tight">Projects</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          A collection of my work, side projects, and open source contributions.
        </p>
      </FadeIn>

      <div className="mb-10 grid grid-cols-1 gap-3">
        {PROJECTS.map((project, index) => (
          <FadeIn key={project.id} delay={index * 0.05}>
            <CardSpotlight className="border-border/50 bg-card/20 hover:border-primary/20 flex h-full flex-col overflow-hidden rounded-xl p-0 transition-all duration-300">
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative z-10 flex h-full flex-col justify-between"
              >
                {project.image && (
                  <div className="border-border/50 relative aspect-video w-full shrink-0 overflow-hidden border-b">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-grow flex-col justify-between p-4">
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <h3 className="text-foreground group-hover:text-primary text-sm font-semibold transition-colors">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="text-muted-foreground group-hover:text-primary size-4 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="text-muted-foreground mb-4 text-xs leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="text-muted-foreground bg-muted hover:bg-muted/80 rounded-md px-1.5 py-0.5 font-mono text-[10px]"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </a>
            </CardSpotlight>
          </FadeIn>
        ))}
      </div>

      <QuoteSection />
    </div>
  );
}

export default ProjectsPage;
