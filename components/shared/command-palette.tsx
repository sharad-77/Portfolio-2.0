"use client";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useTheme } from "@/hooks/use-theme";
import {
  ArrowUpRight,
  Briefcase,
  Code,
  FileText,
  House,
  Envelope,
  Moon,
  Sun,
  GithubLogo,
  LinkedinLogo,
  TwitterLogo,
  InstagramLogo,
} from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

type CommandPaletteProps = {
  isOpen: boolean;
  onClose: () => void;
  setIsOpen: (open: boolean) => void;
};

function CommandPalette({ isOpen, onClose, setIsOpen }: CommandPaletteProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const navigateGroup = [
    {
      id: "home",
      label: "Home",
      icon: <House className="mr-2 size-4" />,
      action: () => router.push("/"),
    },
    {
      id: "work",
      label: "Work Experience",
      icon: <Briefcase className="mr-2 size-4" />,
      action: () => router.push("/work"),
    },
    {
      id: "projects",
      label: "Projects",
      icon: <Code className="mr-2 size-4" />,
      action: () => router.push("/projects"),
    },
    {
      id: "resume",
      label: "Resume",
      icon: <FileText className="mr-2 size-4" />,
      action: () => router.push("/resume"),
    },
  ];

  const connectGroup = [
    {
      id: "github",
      label: "GitHub",
      icon: <GithubLogo className="mr-2 size-4" />,
      action: () => window.open("https://github.com/sharad-77", "_blank"),
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      icon: <LinkedinLogo className="mr-2 size-4" />,
      action: () => window.open("https://www.linkedin.com/in/chavda-sharad-46b7a02a8/", "_blank"),
      external: true,
    },
    {
      id: "twitter",
      label: "Twitter / X",
      icon: <TwitterLogo className="mr-2 size-4" />,
      action: () => window.open("https://x.com/Devxsharad77", "_blank"),
      external: true,
    },
    {
      id: "instagram",
      label: "Instagram",
      icon: <InstagramLogo className="mr-2 size-4" />,
      action: () => window.open("https://www.instagram.com/sharad_77__/", "_blank"),
      external: true,
    },
    {
      id: "email",
      label: "Send Email",
      icon: <Envelope className="mr-2 size-4" />,
      action: () => window.open("mailto:chavdasharad77@gmail.com", "_blank"),
      external: true,
    },
  ];

  const runCommand = useCallback(
    (command: () => unknown) => {
      onClose();
      command();
    },
    [onClose]
  );

  return (
    <CommandDialog open={isOpen} onOpenChange={setIsOpen}>
      <CommandInput placeholder="Search pages, links, actions…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigate">
          {navigateGroup.map((item) => (
            <CommandItem key={item.id} onSelect={() => runCommand(item.action)}>
              {item.icon}
              <span>{item.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Connect">
          {connectGroup.map((item) => (
            <CommandItem key={item.id} onSelect={() => runCommand(item.action)}>
              {item.icon}
              <span className="flex-1">{item.label}</span>
              {item.external && <ArrowUpRight className="ml-auto size-3.5 opacity-50" />}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Preferences">
          <CommandItem onSelect={() => runCommand(() => toggleTheme())}>
            {theme === "dark" ? <Sun className="mr-2 size-4" /> : <Moon className="mr-2 size-4" />}
            <span>{theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

export { CommandPalette };
