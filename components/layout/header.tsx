"use client";

import { CommandPalette } from "@/components/shared";
import { NAV_LINKS } from "@/data/navigation";
import { useCommandPalette } from "@/hooks/use-command-palette";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";
import { Moon, Search, Sun } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const { isOpen, onOpen, onClose, setIsOpen } = useCommandPalette();

  return (
    <>
      <header className="bg-background sticky top-0 z-40 h-16 w-full">
        <div className="mx-auto flex w-full max-w-2xl items-center justify-between px-4 py-3">
          {/* Nav links */}
          <nav className="flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors duration-200",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            {/* Search / command palette trigger */}
            <button
              onClick={onOpen}
              aria-label="Open command palette"
              className="group border-border bg-muted/50 text-muted-foreground hover:border-primary/20 hover:bg-accent hover:text-foreground flex items-center gap-1.5 rounded-md border px-2 py-1.5 text-xs transition-all duration-200"
            >
              <Search className="size-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="border-border bg-background hidden rounded border px-1 py-0.5 font-mono text-[10px] sm:inline-flex">
                ⌘K
              </kbd>
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="border-border bg-muted/50 text-muted-foreground hover:border-primary/20 hover:bg-accent hover:text-foreground flex size-8 items-center justify-center rounded-md border transition-all duration-200"
            >
              {mounted ? (
                theme === "dark" ? (
                  <Sun className="size-3.5" />
                ) : (
                  <Moon className="size-3.5" />
                )
              ) : (
                <span className="size-3.5" />
              )}
            </button>
          </div>
        </div>
      </header>

      <CommandPalette isOpen={isOpen} onClose={onClose} setIsOpen={setIsOpen} />
    </>
  );
}

export { Header };
