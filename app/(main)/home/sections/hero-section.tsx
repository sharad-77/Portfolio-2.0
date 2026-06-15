"use client";

import { GithubDark } from "@/components/ui/svgs/githubDark";
import { GithubLight } from "@/components/ui/svgs/githubLight";
import { InstagramIcon } from "@/components/ui/svgs/instagramIcon";
import { Linkedin } from "@/components/ui/svgs/linkedin";
import { Spotify } from "@/components/ui/svgs/spotify";
import { Twitter } from "@/components/ui/svgs/twitter";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { SITE_CONFIG } from "@/config/site";
import ProfileIMG from "@/public/images/Profile.png";
import { Check, Copy, Mail } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const socialLinks = [
  {
    name: "GitHub",
    href: SITE_CONFIG.github,
    icon: (
      <>
        <GithubLight className="size-4 dark:hidden" />
        <GithubDark className="hidden size-4 dark:block" />
      </>
    ),
  },
  {
    name: "LinkedIn",
    href: SITE_CONFIG.linkedin,
    icon: <Linkedin className="size-4" />,
  },
  {
    name: "Twitter",
    href: SITE_CONFIG.twitter,
    icon: <Twitter className="size-4" />,
  },
  {
    name: "Instagram",
    href: SITE_CONFIG.instagram,
    icon: <InstagramIcon className="size-4" />,
  },
  {
    name: "Email",
    href: `mailto:${SITE_CONFIG.email}`,
    icon: <Mail className="size-4" color="#909092" />,
  },
];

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
        <Image
          src={ProfileIMG}
          alt={SITE_CONFIG.name}
          width={100}
          height={100}
          className="size-24 rounded-full bg-blue-300 object-cover dark:bg-yellow-300"
          priority
        />
        <div className="flex flex-col gap-0.5">
          <h1 className="text-foreground text-2xl font-bold tracking-tight sm:text-3xl">
            {SITE_CONFIG.name}
          </h1>
          <div className="text-muted-foreground flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            <span>Engineer</span>
            <span className="text-muted-foreground/40">&sdot;</span>
            <span>Backend Architect</span>
            <span className="text-muted-foreground/40">&sdot;</span>
            <Tooltip open={copied ? true : undefined}>
              <TooltipTrigger asChild>
                <button
                  onClick={onClickCopyEmail}
                  className="group/copy hover:text-foreground flex items-center gap-1 transition-colors duration-200"
                  aria-label="Copy email address"
                >
                  <span className="decoration-border group-hover/copy:decoration-foreground underline underline-offset-4">
                    Email
                  </span>
                  {copied ? (
                    <Check className="text-primary size-3" />
                  ) : (
                    <Copy className="size-3 opacity-50 transition-opacity group-hover/copy:opacity-100" />
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{copied ? "Copied!" : "Click to copy email"}</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>

      {/* Bio */}
      <p className="text-muted-foreground text-sm leading-relaxed">{SITE_CONFIG.bio}</p>

      {/* Now playing strip */}
      <div className="flex items-center gap-2">
        <Spotify className="text-primary size-5" />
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
      <div className="flex flex-wrap gap-3">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.name}
            className="hover:bg-accent flex items-center justify-center rounded-md transition-colors"
          >
            {link.icon}
          </a>
        ))}
      </div>
    </div>
  );
}

export { HeroSection };
