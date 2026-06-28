import { Gear, Terminal, Monitor } from "@phosphor-icons/react";

export const devItems = [
  {
    id: "setup",
    title: "Setup",
    description: "VSCode / Cursor configuration, extensions, and editor workflow.",
    icon: <Gear className="size-4" />,
    href: "#",
    comingSoon: true,
  },
  {
    id: "terminal",
    title: "Terminal",
    description: "Shell config, aliases, Zsh plugins, and prompt setup I use daily.",
    icon: <Terminal className="size-4" />,
    href: "#",
    comingSoon: true,
  },
  {
    id: "gears",
    title: "Gears",
    description: "Hardware, peripherals, and tools that power my development environment.",
    icon: <Monitor className="size-4" />,
    href: "#",
    comingSoon: true,
  },
];
