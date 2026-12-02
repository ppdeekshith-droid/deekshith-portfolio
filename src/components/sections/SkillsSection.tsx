"use client";

import { motion } from "framer-motion";
import { SectionTransition } from "@/components/motion/SectionTransition";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

const SKILLS = [
  { name: "Java", category: "Core / Backend", code: "01" },
  { name: "C++", category: "Systems / DSA", code: "02" },
  { name: "React.js", category: "Frontend UI", code: "03" },
  { name: "Node.js", category: "Runtime / APIs", code: "04" },
  { name: "JavaScript", category: "Language", code: "05" },
  { name: "HTML", category: "Markup", code: "06" },
  { name: "CSS", category: "Styling / Motion", code: "07" },
];

const EASE_EXPO = [0.16, 1, 0.32, 1] as const;

export function SkillsSection() {
  return (
    <SectionTransition id="skills">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 space-y-3">
          <RevealOnScroll duration={0.45} y={12}>
            <span className="font-mono text-xs tracking-[0.16em] text-red-400 uppercase">
              // 02.00 // TECHNICAL STACK
            </span>
          </RevealOnScroll>

          <AnimatedHeading
            text="Skills & Capabilities"
            as="h2"
            className="font-editorial text-3xl md:text-5xl font-extrabold tracking-tight text-white"
          />

          <RevealOnScroll delay={0.1} duration={0.6} y={14}>
            <p className="text-zinc-400 max-w-xl text-base">
              Core languages and web technologies used to architect modern software and
              interactive interfaces.
            </p>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SKILLS.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.7, delay: idx * 0.07, ease: EASE_EXPO }}
              whileHover={{ y: -4 }}
              data-interactive
              className="group relative p-5 rounded-xl bg-[#0b0b10]/90 border border-white/10 hover:border-red-500/50 transition-colors duration-300 overflow-hidden"
            >
              {/* Subtle Hover Glow */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "radial-gradient(240px circle at 50% 0%, rgba(239,68,68,0.14), transparent 70%)",
                }}
              />

              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-zinc-500 group-hover:text-red-400 transition-colors">
                    SYS_{skill.code}
                  </span>
                  <span className="text-zinc-400">{skill.category}</span>
                </div>

                <h3 className="font-editorial text-2xl font-bold text-white group-hover:text-red-400 transition-colors duration-300">
                  {skill.name}
                </h3>

                {/* Animated Progress / Signal Indicator (no invented percentage) */}
                <div className="space-y-1.5 pt-1">
                  <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-red-600 via-red-400 to-purple-500"
                      initial={{ scaleX: 0, originX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{
                        duration: 0.9,
                        delay: 0.2 + idx * 0.08,
                        ease: EASE_EXPO,
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
                    <span>ACTIVE MODULE</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500/70 group-hover:bg-red-400 group-hover:shadow-[0_0_8px_#ef4444] transition-all" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionTransition>
  );
}
