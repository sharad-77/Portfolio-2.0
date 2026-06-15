import { FadeIn } from "@/components/animations/fade-in";
import {
  DevelopmentSection,
  ExperienceSection,
  HeroSection,
  ProjectsSection,
  QuoteSection,
} from "@/app/(main)/home/sections";

function Home() {
  return (
    <div className="flex flex-col gap-10">
      <FadeIn>
        <section id="home">
          <HeroSection />
        </section>
      </FadeIn>

      <ExperienceSection />
      <ProjectsSection />
      <DevelopmentSection />
      <QuoteSection />
    </div>
  );
}

export { Home };
