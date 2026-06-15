"use client";

import { FadeIn } from "@/components/animations/fade-in";
import { QuoteSection } from "@/app/(main)/home/sections";
import { ExternalLink } from "lucide-react";
import { useState } from "react";

function ResumePage() {
  const [hasError, setHasError] = useState(false);
  const resumePath = "/resume.pdf";

  return (
    <div className="flex flex-col">
      <FadeIn className="py-8">
        <h1 className="text-foreground text-2xl font-bold tracking-tight">Resume</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          View and download my professional resume.
        </p>
      </FadeIn>

      <FadeIn
        delay={0.1}
        className="border-border bg-card/20 relative overflow-hidden rounded-xl border"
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
            <ExternalLink className="size-3.5" />
          </a>
        </div>

        {hasError ? (
          <div className="flex h-64 flex-col items-center justify-center gap-3 p-8 text-center">
            <p className="text-foreground text-sm font-medium">Resume PDF not yet uploaded</p>
            <p className="text-muted-foreground text-xs">
              Place your resume at{" "}
              <code className="bg-muted rounded px-1 py-0.5 font-mono text-[11px]">
                public/resume.pdf
              </code>{" "}
              to display it here.
            </p>
            <a
              href="mailto:sharadchavda18@gmail.com"
              className="text-primary hover:text-primary/80 mt-2 text-xs underline underline-offset-4 transition-colors"
            >
              Request resume via email
            </a>
          </div>
        ) : (
          <iframe
            src={`${resumePath}#toolbar=0&navpanes=0&scrollbar=0`}
            className="h-[80vh] min-h-[600px] w-full"
            title="Chavda Sharad — Resume"
            onError={() => setHasError(true)}
          />
        )}
      </FadeIn>

      <QuoteSection />
    </div>
  );
}

export default ResumePage;
