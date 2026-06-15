export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-border/50 mt-12 w-full border-t py-6">
      <div className="text-muted-foreground flex flex-col items-center justify-between gap-4 text-xs sm:flex-row">
        <p>&copy; {currentYear} Chavda Sharad. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Built with{" "}
          <a
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:text-primary font-medium transition-colors"
          >
            Next.js
          </a>
          ,{" "}
          <a
            href="https://tailwindcss.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:text-primary font-medium transition-colors"
          >
            Tailwind
          </a>{" "}
          &amp;{" "}
          <a
            href="https://typescriptlang.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:text-primary font-medium transition-colors"
          >
            TypeScript
          </a>
        </p>
      </div>
    </footer>
  );
}
