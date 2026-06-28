import { FadeIn } from "@/components/animations/fade-in";
import {
  DevelopmentSection,
  ExperienceSection,
  HeroSection,
  ProjectsSection,
  QuoteSection,
  SkillsSection,
} from "@/components/sections/home";

function Home() {
  return (
    <div className="flex flex-col gap-10 py-2 sm:py-8">
      <FadeIn>
        <section id="home">
          <HeroSection />
        </section>
      </FadeIn>

      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <DevelopmentSection />
      <QuoteSection />
    </div>
  );
}

export { Home };
