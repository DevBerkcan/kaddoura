"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}

const offsets = {
  up: { y: 44 },
  down: { y: -44 },
  left: { x: 50 },
  right: { x: -50 },
};

/**
 * Lässt Inhalte beim Scrollen einschweben – nur über Bewegung, nie über
 * Transparenz. So ist der Text im Server-HTML sichtbar (LCP, Crawler,
 * KI-Systeme ohne JavaScript). Bei reduzierter Bewegung gibt es keine Animation.
 */
export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className,
}: RevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={reduceMotion ? false : offsets[direction]}
      animate={isInView ? { x: 0, y: 0 } : undefined}
      transition={{
        duration: 0.85,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
