"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds. Use sparingly, and never uniform across siblings. */
  delay?: number;
  /** Travel in px. Lead elements travel further than support. */
  distance?: number;
  as?: "div" | "article" | "li";
};

/**
 * One entrance per container. Wrap a whole group with a single Reveal
 * instead of animating a parent and also staggering its children.
 * Reduced motion is handled globally by <MotionConfig reducedMotion="user">.
 */
export function Reveal({ children, className, delay = 0, distance = 24, as = "div" }: RevealProps) {
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial={{ opacity: 0, transform: `translateY(${distance}px)` }}
      whileInView={{ opacity: 1, transform: "translateY(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1], delay }}
    >
      {children}
    </Component>
  );
}
