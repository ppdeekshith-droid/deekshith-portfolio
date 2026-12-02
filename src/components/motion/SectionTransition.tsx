"use client";

import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface SectionTransitionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  showDivider?: boolean;
}

const EASE_EXPO = [0.16, 1, 0.32, 1] as const;

/**
 * Cinematic section wrapper with scroll-linked progression and animated red divider line.
 */
export function SectionTransition({
  children,
  id,
  className = "",
  showDivider = true,
}: SectionTransitionProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.8"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.55, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <motion.section
      ref={ref}
      id={id}
      style={{ opacity, y }}
      className={`relative py-24 md:py-32 ${className}`}
    >
      {showDivider && (
        <div className="mx-auto max-w-6xl px-6 mb-16">
          <div className="relative h-px w-full bg-white/10 overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-red-600 via-red-500 to-transparent"
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.0, ease: EASE_EXPO }}
            />
          </div>
        </div>
      )}
      {children}
    </motion.section>
  );
}
