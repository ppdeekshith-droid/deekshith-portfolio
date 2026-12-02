"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
  onMount?: boolean;
}

const EASE_EXPO = [0.16, 1, 0.32, 1] as const;

/**
 * Image container with bottom-up clip-path reveal (1.0-1.4s), smooth scale, and scroll parallax.
 */
export function ParallaxImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  delay = 0.45,
  onMount = false,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="w-full h-full"
        initial={{
          clipPath: "inset(100% 0% 0% 0%)",
          scale: 1.12,
          opacity: 0,
        }}
        animate={
          onMount
            ? {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                opacity: 1,
              }
            : undefined
        }
        whileInView={
          onMount
            ? undefined
            : {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                opacity: 1,
              }
        }
        viewport={onMount ? undefined : { once: true, amount: 0.25 }}
        transition={{
          duration: 1.25,
          delay,
          ease: EASE_EXPO,
        }}
      >
        <motion.img
          src={src}
          alt={alt}
          style={{ y }}
          className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
        />
      </motion.div>
    </div>
  );
}
