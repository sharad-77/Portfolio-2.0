"use client";

import { Moon, Search, SunMedium } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useTheme } from "@/hooks/use-theme";

const navLinks = [
  {
    label: "Home",
    href: "#home",
  },
  {
    label: "Work",
    href: "#work",
  },
  {
    label: "Projects",
    href: "#projects",
  },
  {
    label: "Resume",
    href: "#resume",
  },
];

export default function Header() {
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <header className="bg-background/80 sticky top-0 z-50 backdrop-blur-xl">
      <div className="container mx-auto flex h-14 items-center justify-between">
        <nav>
          <ul className="text-muted-foreground flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="hover:text-foreground transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <Button variant="ghost" size="icon" className="text-muted-foreground cursor-pointer">
            <Search className="size-4" />
          </Button>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={toggleTheme} className="cursor-pointer">
                {mounted ? (
                  theme === "dark" ? (
                    <SunMedium className="size-4" />
                  ) : (
                    <Moon className="size-4" />
                  )
                ) : (
                  <span className="block size-4" />
                )}
              </Button>
            </TooltipTrigger>

            <TooltipContent>
              <p>Toggle theme</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </header>
  );
}
