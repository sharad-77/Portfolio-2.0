"use client";

import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { SITE_CONFIG } from "@/config/site";
import { Check, CopySimple, SpotifyLogo } from "@phosphor-icons/react";
import Image from "next/image";
import { useState } from "react";
import { socialLinks } from "@/data/social";

function HeroSection() {
  const [copied, setCopied] = useState(false);

  const onClickCopyEmail = () => {
    navigator.clipboard.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Avatar + Name */}
      <div className="flex items-center gap-4">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-blue-300 sm:h-24 sm:w-24 dark:bg-yellow-300">
          <Image
            src="/images/Profile.png"
            alt={SITE_CONFIG.name}
            fill
            className="scale-110 object-cover object-[center_10%]"
            priority
          />
        </div>
        <div className="flex flex-col gap-0.5">
          <h1 className="text-foreground text-2xl font-bold tracking-tight sm:text-3xl">
            {SITE_CONFIG.name}
          </h1>
          <div className="text-muted-foreground flex flex-wrap items-center gap-1 text-xs sm:gap-1.5 sm:text-sm">
            <span>Engineer</span>
            <span className="text-muted-foreground/40">&sdot;</span>
            <span>Backend Architect</span>
            <span className="text-muted-foreground/40">&sdot;</span>
            <button
              onClick={onClickCopyEmail}
              className="group/copy hover:text-foreground flex cursor-pointer items-center gap-1 transition-colors duration-200"
              aria-label="Copy email address"
            >
              <span className="decoration-border group-hover/copy:decoration-foreground underline underline-offset-4">
                Email
              </span>
              {copied ? (
                <Check className="text-primary size-3" />
              ) : (
                <CopySimple className="size-3 opacity-50 transition-opacity group-hover/copy:opacity-100" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Bio */}
      <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">{SITE_CONFIG.bio}</p>

      {/* Now playing strip */}
      <div className="flex items-center gap-2">
        <SpotifyLogo className="text-primary size-5" />
        <span className="text-muted-foreground text-xs">
          Last played &mdash;{" "}
          <a
            href={SITE_CONFIG.nowPlaying.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:text-primary font-medium transition-colors"
          >
            {SITE_CONFIG.nowPlaying.title}
          </a>
          <span className="text-muted-foreground/50 mx-1">·</span>
          <span>{SITE_CONFIG.nowPlaying.artist}</span>
        </span>
      </div>

      {/* Social links */}
      <div className="flex flex-wrap gap-2">
        <TooltipProvider>
          {socialLinks.map((link) => (
            <Tooltip key={link.name}>
              <TooltipTrigger asChild>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className="hover:bg-accent flex items-center justify-center rounded-md transition-colors"
                >
                  {link.icon}
                </a>
              </TooltipTrigger>
              <TooltipContent>
                <p>{link.name}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </div>
    </div>
  );
}

export { HeroSection };
