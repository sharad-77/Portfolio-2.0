"use client";

import { CommandPalette } from "@/components/shared";
import { NAV_LINKS } from "@/data/navigation";
import { useCommandPalette } from "@/hooks/use-command-palette";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";
import { MagnifyingGlass, Moon, Sun } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const { isOpen, onOpen, onClose, setIsOpen } = useCommandPalette();

  return (
    <>
      <header className="bg-background sticky top-0 z-40 h-14 w-full px-2">
        <div className="mx-auto flex w-full max-w-2xl items-center justify-between py-2 sm:py-3">
          {/* Nav links */}
          <nav className="flex sm:gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-md px-2 py-1.5 text-sm font-medium transition-colors duration-200 sm:px-2.5",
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
          <div className="flex items-center gap-1 pr-1 sm:pr-0">
            {/* Search / command palette trigger */}
            <button
              onClick={onOpen}
              aria-label="Open command palette"
              className="group border-border sm:bg-muted/50 text-muted-foreground hover:border-primary/20 hover:bg-accent hover:text-foreground flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-xs transition-all duration-200 sm:border"
            >
              <MagnifyingGlass className="size-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="border-border bg-background hidden rounded border px-1 font-mono text-[10px] sm:inline-flex">
                ⌘K
              </kbd>
            </button>

            {/* Theme toggle */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={toggleTheme}
                  aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                  className="border-border sm:bg-muted/50 text-muted-foreground hover:border-primary/20 hover:bg-accent hover:text-foreground flex size-8 cursor-pointer items-center justify-center rounded-md transition-all duration-200 sm:border"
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
              </TooltipTrigger>
              <TooltipContent>
                <p>Switch to {theme === "dark" ? "light" : "dark"} mode</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </header>

      <CommandPalette isOpen={isOpen} onClose={onClose} setIsOpen={setIsOpen} />
    </>
  );
}

export { Header };
