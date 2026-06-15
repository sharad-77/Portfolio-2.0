type SocialLink = {
  name: string;
  href: string;
  label: string;
};

const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/sharad-77",
    label: "GitHub profile",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/sharadchavda",
    label: "LinkedIn profile",
  },
  {
    name: "Twitter",
    href: "https://x.com/sharadchavda",
    label: "Twitter / X profile",
  },
  {
    name: "Email",
    href: "mailto:sharadchavda18@gmail.com",
    label: "Send email",
  },
];

export type { SocialLink };
export { SOCIAL_LINKS };
