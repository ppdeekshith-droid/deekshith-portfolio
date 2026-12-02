"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionTransitionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  showDivider?: boolean;
}

const EASE_EXPO = [0.16, 1, 0.32, 1] as const;

/**
 * GPU-composited section transition with animated red horizontal divider line.
 */
export function SectionTransition({
  children,
  id,
  className = "",
  showDivider = true,
}: SectionTransitionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.08 }}
      transition={{ duration: 0.75, ease: EASE_EXPO }}
      className={`relative py-24 md:py-32 ${className}`}
    >
      {showDivider && (
        <div className="mx-auto max-w-6xl px-6 mb-16">
          <div className="relative h-px w-full bg-white/10 overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-red-600 via-red-500 to-transparent"
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.9, ease: EASE_EXPO }}
            />
          </div>
        </div>
      )}
      {children}
    </motion.section>
  );
}
