import { FadeIn } from "@/components/animations/fade-in";
import { QuoteSection } from "@/components/sections/home";
import { ArrowSquareOut } from "@phosphor-icons/react/dist/ssr";

export default function ResumePage() {
  const resumePath = "/Document/Chavda Sharad Resume.pdf";

  return (
    <div className="flex flex-col">
      <FadeIn className="py-2 sm:py-8">
        <h1 className="text-foreground text-2xl font-bold tracking-tight">Resume</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          View my full professional experience and details.
        </p>
      </FadeIn>

      <FadeIn
        delay={0.1}
        className="border-border bg-card/20 relative mb-10 overflow-hidden rounded-xl border"
      >
        {/* Open in new tab button */}
        <div className="absolute top-3 right-3 z-10">
          <a
            href={resumePath}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open resume in new tab"
            className="border-border bg-background/80 text-muted-foreground hover:border-primary/20 hover:bg-accent hover:text-foreground flex size-8 items-center justify-center rounded-md border backdrop-blur-sm transition-all duration-200"
          >
            <ArrowSquareOut className="size-3.5" />
          </a>
        </div>

        <div className="min-h-[800px] w-full p-0 sm:p-0">
          <iframe
            src={`${resumePath}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
            className="h-[800px] w-full rounded-b-xl border-none"
            title="Resume"
          />
        </div>
      </FadeIn>

      <QuoteSection />
    </div>
  );
}
