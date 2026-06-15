import { FadeIn } from "@/components/animations/fade-in";

function QuoteSection() {
  return (
    <section>
      <FadeIn>
        <div className="border-border/50 bg-card/20 rounded-xl border p-6">
          <blockquote className="relative">
            <span
              className="text-muted-foreground/20 absolute -top-3 -left-1 font-serif text-6xl leading-none select-none"
              aria-hidden
            >
              &ldquo;
            </span>
            <p className="text-muted-foreground relative z-10 font-serif text-base leading-relaxed italic">
              &quot;Man is made by his belief. As he believes, so he is.&quot;
            </p>
            <footer className="text-muted-foreground/60 mt-3 text-right font-mono text-[11px]">
              &mdash; Bhagavad Gita
            </footer>
          </blockquote>
        </div>
      </FadeIn>
    </section>
  );
}

export { QuoteSection };
