import { GithubLogo, LinkedinLogo, XLogo, InstagramLogo, Envelope } from "@phosphor-icons/react";
import { SITE_CONFIG } from "@/config/site";

export const socialLinks = [
  {
    name: "GitHub",
    href: SITE_CONFIG.github,
    icon: <GithubLogo className="text-muted-foreground size-4 sm:size-5" />,
  },
  {
    name: "LinkedIn",
    href: SITE_CONFIG.linkedin,
    icon: <LinkedinLogo className="text-muted-foreground size-4 sm:size-5" />,
  },
  {
    name: "Twitter",
    href: SITE_CONFIG.twitter,
    icon: <XLogo className="text-muted-foreground size-4 sm:size-5" />,
  },
  {
    name: "Instagram",
    href: SITE_CONFIG.instagram,
    icon: <InstagramLogo className="text-muted-foreground size-4 sm:size-5" />,
  },
  {
    name: "Email",
    href: `mailto:${SITE_CONFIG.email}`,
    icon: <Envelope className="text-muted-foreground size-4 sm:size-5" />,
  },
];
