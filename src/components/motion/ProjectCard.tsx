"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  indexLabel: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  href?: string;
  linkLabel?: string;
  mockup: ReactNode;
  delay?: number;
}

const EASE_EXPO = [0.16, 1, 0.32, 1] as const;

/**
 * Cinematic project presentation card with animated red border,
 * clip-path mockup reveal, smooth hover scale, and editorial layout.
 */
export function ProjectCard({
  indexLabel,
  title,
  subtitle,
  description,
  tags,
  href,
  linkLabel = "View Project",
  mockup,
  delay = 0,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: EASE_EXPO }}
      className="group relative rounded-2xl bg-[#0a0a10]/90 border border-white/10 overflow-hidden transition-colors duration-500 hover:border-red-500/50"
    >
      {/* Animated Red Top Border Trace */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-600 via-red-400 to-transparent z-20"
        initial={{ scaleX: 0, originX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 1.0, delay: delay + 0.15, ease: EASE_EXPO }}
      />

      {/* Ambient Hover Glow */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{
          background:
            "radial-gradient(600px circle at 50% 0%, rgba(239,68,68,0.12), transparent 60%)",
        }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-10 items-center relative z-10">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-red-400">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
              <span>{indexLabel}</span>
            </div>

            <h3 className="font-editorial text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              {title}
            </h3>

            <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              {subtitle}
            </p>
          </div>

          <p className="text-zinc-300 text-base leading-relaxed">
            {description}
          </p>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] px-3 py-1 rounded-md bg-white/[0.04] border border-white/10 text-zinc-300 group-hover:border-red-500/30 transition-colors duration-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="pt-2 relative z-30">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                data-interactive
                className="relative z-30 inline-flex items-center gap-2 font-mono text-xs tracking-wider uppercase text-white px-5 py-3 rounded-lg bg-red-600/90 hover:bg-red-500 border border-red-400/30 shadow-lg shadow-red-600/20 transition-all duration-300 group/btn"
              >
                <span>{linkLabel}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider uppercase text-zinc-300 px-5 py-3 rounded-lg bg-white/[0.04] border border-white/10">
                <span>{linkLabel}</span>
                <ArrowUpRight className="w-4 h-4 text-red-400" />
              </span>
            )}
          </div>
        </div>

        {/* Right: Clip-Path Animated Project Mockup */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.06, opacity: 0 }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1, opacity: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 1.15, delay: delay + 0.1, ease: EASE_EXPO }}
            className="relative rounded-xl overflow-hidden border border-white/10 bg-[#050508] shadow-2xl transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          >
            {mockup}
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}
