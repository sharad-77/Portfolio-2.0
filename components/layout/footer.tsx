"use client";

import {
  GithubLogo,
  LinkedinLogo,
  TwitterLogo,
  InstagramLogo,
  Envelope,
} from "@phosphor-icons/react";
import { FOOTER_NAV_LINKS } from "@/data/navigation";
import { SITE_CONFIG } from "@/config/site";
import Link from "next/link";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-border/50 bg-card mt-16 w-full border-t">
      <div className="mx-auto w-full max-w-2xl px-6 py-10 sm:px-4">
        {/* Horizontal flex layout */}
        <div className="mb-8 flex flex-row justify-between gap-4 px-2 sm:grid sm:grid-cols-2 sm:gap-8">
          {/* Navigate */}
          <div>
            <p className="text-muted-foreground mb-3 text-[10px] font-semibold tracking-widest uppercase">
              Navigate
            </p>
            <ul className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-4">
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <p className="text-muted-foreground mb-3 text-[10px] font-semibold tracking-widest uppercase">
              Connect
            </p>
            <ul className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-4">
              {/* GitHub */}
              <li>
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <GithubLogo className="size-4 shrink-0" />
                    GitHub
                  </div>
                </a>
              </li>

              {/* LinkedIn */}
              <li>
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <LinkedinLogo className="size-4 shrink-0" />
                    LinkedIn
                  </div>
                </a>
              </li>

              {/* Twitter */}
              <li>
                <a
                  href={SITE_CONFIG.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <TwitterLogo className="size-4 shrink-0" />
                    Twitter
                  </div>
                </a>
              </li>

              {/* Instagram */}
              <li>
                <a
                  href={SITE_CONFIG.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <InstagramLogo className="size-4 shrink-0" />
                    Instagram
                  </div>
                </a>
              </li>

              {/* Email */}
              <li>
                <a
                  href="mailto:chavdasharad77@gmail.com"
                  aria-label="Email"
                  className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Envelope className="size-4 shrink-0" />
                    Email
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-border/50 text-muted-foreground flex flex-col items-start justify-between gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center">
          <p>© {currentYear} Chavda Sharad. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
