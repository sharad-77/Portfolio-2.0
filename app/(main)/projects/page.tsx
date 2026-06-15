import { FadeIn } from "@/components/animations/fade-in";
import { Badge } from "@/components/ui/badge";
import { QuoteSection } from "@/app/(main)/home/sections";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";

function ProjectsPage() {
  return (
    <div className="flex flex-col">
      <FadeIn className="py-8">
        <h1 className="text-foreground text-2xl font-bold tracking-tight">Projects</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          A collection of my work, side projects, and open source contributions.
        </p>
      </FadeIn>

      <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <FadeIn key={project.id} delay={index * 0.05}>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group border-border bg-card/20 hover:border-primary/20 hover:bg-accent flex h-full flex-col justify-between rounded-xl border p-4 transition-all duration-300"
            >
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
              <div className="flex flex-wrap gap-1.5">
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
            </a>
          </FadeIn>
        ))}
      </div>

      <QuoteSection />
    </div>
  );
}

export default ProjectsPage;
