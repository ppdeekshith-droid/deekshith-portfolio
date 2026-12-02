"use client";

import { motion } from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  onMount?: boolean;
}

const EASE_EXPO = [0.16, 1, 0.32, 1] as const;

/**
 * Word-by-word masked upward text reveal (0.6-0.9s smooth timing).
 */
export function AnimatedText({
  text,
  className = "",
  delay = 0,
  onMount = false,
}: AnimatedTextProps) {
  const words = text.split(" ");

  return (
    <motion.p
      className={className}
      initial="hidden"
      animate={onMount ? "visible" : undefined}
      whileInView={onMount ? undefined : "visible"}
      viewport={onMount ? undefined : { once: false, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.028,
            delayChildren: delay,
          },
        },
      }}
    >
      {words.map((word, idx) => (
        <span key={idx} className="inline-block overflow-hidden mr-[0.28em]">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "100%", opacity: 0 },
              visible: {
                y: "0%",
                opacity: 1,
                transition: { duration: 0.7, ease: EASE_EXPO },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.p>
  );
}
