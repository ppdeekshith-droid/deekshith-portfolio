"use client";

import { motion } from "framer-motion";

interface AnimatedHeadingProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  onMount?: boolean;
  as?: "h1" | "h2" | "h3";
}

const EASE_EXPO = [0.16, 1, 0.32, 1] as const;

/**
 * Character-by-character staggered heading reveal grouped by word
 * so words never break mid-word across lines.
 */
export function AnimatedHeading({
  text,
  className = "",
  delay = 0,
  stagger = 0.035,
  onMount = false,
  as = "h2",
}: AnimatedHeadingProps) {
  const Tag = motion[as];
  const words = text.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const charVariants = {
    hidden: {
      y: "110%",
      opacity: 0,
    },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.75,
        ease: EASE_EXPO,
      },
    },
  };

  return (
    <Tag
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={onMount ? "visible" : undefined}
      whileInView={onMount ? undefined : "visible"}
      viewport={onMount ? undefined : { once: false, amount: 0.2 }}
      aria-label={text}
    >
      {words.map((word, wIdx) => (
        <span
          key={`${word}-${wIdx}`}
          className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0"
        >
          {Array.from(word).map((char, cIdx) => (
            <span
              key={`${char}-${cIdx}`}
              className="inline-block overflow-hidden align-bottom"
            >
              <motion.span variants={charVariants} className="inline-block">
                {char}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
