"use client";

import { cn } from "@/lib/utils";
import { motion, type Variants } from "motion/react";

type FadeInProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
};

const fadeInVariants: Variants = {
  hidden: (direction: string) => {
    const directionMap = {
      up: { y: 16, opacity: 0 },
      down: { y: -16, opacity: 0 },
      left: { x: 16, opacity: 0 },
      right: { x: -16, opacity: 0 },
      none: { opacity: 0 },
    };
    return directionMap[direction as keyof typeof directionMap] ?? { opacity: 0 };
  },
  visible: {
    y: 0,
    x: 0,
    opacity: 1,
  },
};

function FadeIn({ children, className, delay = 0, direction = "up" }: FadeInProps) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-32px" }}
      custom={direction}
      variants={fadeInVariants}
      transition={{ duration: 0.45, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}

export { FadeIn };
