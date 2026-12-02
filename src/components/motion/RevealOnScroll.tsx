"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  scale?: number;
}

const EASE_EXPO = [0.16, 1, 0.32, 1] as const;

/**
 * Smooth scroll-triggered fade + translate + optional scale reveal.
 */
export function RevealOnScroll({
  children,
  className = "",
  delay = 0,
  duration = 0.85,
  y = 28,
  scale = 1,
}: RevealOnScrollProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration, delay, ease: EASE_EXPO }}
    >
      {children}
    </motion.div>
  );
}
