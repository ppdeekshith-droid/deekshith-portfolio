"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Code2, Layers, Terminal } from "lucide-react";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { MagneticButton } from "@/components/motion/MagneticButton";

const EASE_EXPO = [0.16, 1, 0.32, 1] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const watermarkOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.12]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Massive Condensed PORTFOLIO Watermark across top (overlapping top of Hero just like video) */}
      <motion.div
        style={{ y: watermarkY, opacity: watermarkOpacity }}
        className="pointer-events-none select-none w-full flex justify-center z-10 -mb-6 sm:-mb-10 lg:-mb-14"
        aria-hidden="true"
      >
        <AnimatedHeading
          text="PORTFOLIO"
          as="h2"
          onMount
          delay={0.3}
          stagger={0.04}
          className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.85] text-[18vw] lg:text-[15.5vw] text-red-500/[0.08] [-webkit-text-stroke:1.5px_rgba(239,68,68,0.34)]"
        />
      </motion.div>

      {/* 3-Zone Video-Matched Alignment: Left Text | Center Portrait | Right Stacked Cards */}
      <div className="mx-auto max-w-6xl w-full px-6 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* LEFT ZONE: Greeting, Name, Badge, Intro, CTAs */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-1">
              <motion.span
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.45, ease: EASE_EXPO }}
                className="block font-script text-3xl sm:text-4xl text-red-500 -rotate-2"
              >
                Hello, I&apos;m
              </motion.span>

              <div className="relative inline-block">
                <AnimatedHeading
                  text="DEEKSHITH CH"
                  as="h1"
                  onMount
                  delay={0.58}
                  stagger={0.03}
                  className="font-editorial text-4xl sm:text-5xl xl:text-[54px] font-extrabold tracking-tight leading-[1.02] text-white"
                />
                <motion.span
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.75, delay: 0.98, ease: EASE_EXPO }}
                  className="block h-[3px] w-3/4 mt-2 bg-gradient-to-r from-red-500 via-red-400 to-transparent shadow-[0_0_16px_rgba(239,68,68,0.85)]"
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.72, ease: EASE_EXPO }}
              className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 font-mono text-[10px] tracking-[0.14em] text-red-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444] animate-pulse" />
              <span>FULL STACK DEVELOPER</span>
            </motion.div>

            <AnimatedText
              text="I build modern software, digital products and beautiful web experiences."
              onMount
              delay={0.88}
              className="text-base sm:text-lg text-zinc-300 leading-relaxed"
            />

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.08, ease: EASE_EXPO }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <MagneticButton
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-mono text-[11px] font-semibold tracking-widest uppercase shadow-lg shadow-red-600/25 border border-red-400/30 transition-all"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] text-zinc-100 font-mono text-[11px] font-semibold tracking-widest uppercase border border-white/15 hover:border-red-500/40 transition-all"
              >
                <span>Get In Touch</span>
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.25 }}
              className="flex flex-wrap items-center gap-5 pt-3 border-t border-white/10 font-mono text-[10px] text-zinc-400"
            >
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-red-400" />
                BCA GRADUATE — 2024
              </span>
              <span className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-purple-400" />
                SOFTWARE &amp; SAAS
              </span>
            </motion.div>
          </div>

          {/* CENTER ZONE: Crimson Portrait Card aligned beside text */}
          <div className="lg:col-span-4 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.55, ease: EASE_EXPO }}
              className="relative p-2 rounded-2xl border border-dashed border-red-500/45"
            >
              <span className="absolute -top-1.5 -left-1.5 w-2.5 h-2.5 border-2 border-red-500 bg-[#050507] z-20" />
              <span className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 border-2 border-red-500 bg-[#050507] z-20" />
              <span className="absolute -bottom-1.5 -left-1.5 w-2.5 h-2.5 border-2 border-red-500 bg-[#050507] z-20" />
              <span className="absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 border-2 border-red-500 bg-[#050507] z-20" />

              <span className="absolute -top-3 right-3 z-20 font-mono text-[10px] tracking-wider px-2 py-0.5 rounded bg-red-600 text-white shadow-md shadow-red-600/40">
                PROFILE // 2024
              </span>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-[250px] sm:w-[275px] h-[325px] sm:h-[360px] rounded-xl overflow-hidden bg-[#0a0a0f] border border-red-500/40 shadow-[0_24px_60px_rgba(0,0,0,0.75),0_0_45px_rgba(239,68,68,0.2)]"
              >
                <motion.div
                  initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  transition={{ duration: 0.9, delay: 0.65, ease: EASE_EXPO }}
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_34%,#ef4444_0%,#b91c1c_58%,#3b0707_100%)]"
                />

                <div
                  className="absolute inset-0 z-10 opacity-60 pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(0,0,0,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.16) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />

                <ParallaxImage
                  src="/profile.png"
                  alt="Deekshith CH"
                  onMount
                  delay={0.85}
                  className="w-full h-full z-10"
                  imgClassName="object-top grayscale contrast-115 drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)] hover:grayscale-0 transition-[filter] duration-500"
                />

                <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#050507]/90 via-transparent to-transparent" />
                <div className="pointer-events-none absolute left-0 right-0 h-[3px] z-20 bg-gradient-to-r from-transparent via-white/80 to-transparent shadow-[0_0_12px_rgba(239,68,68,0.85)] animate-hud-scan" />

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.3, ease: EASE_EXPO }}
                  className="absolute bottom-3 left-3 right-3 z-30 flex items-center justify-between px-3 py-2 rounded-lg bg-[#050507]/85 backdrop-blur-md border border-white/10 font-mono text-[10px] tracking-wider text-white"
                >
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                    DEEKSHITH CH
                  </span>
                  <span className="text-zinc-400">DEV_SYS</span>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT ZONE: Stacked Floating Info Cards (matching the 2 right-side cards in video) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.95, ease: EASE_EXPO }}
              className="p-4 rounded-xl bg-[#0b0b12]/85 backdrop-blur-md border border-white/10 hover:border-red-500/45 transition-colors duration-300"
            >
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-zinc-400 mb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
                <span>FOCUS_01</span>
              </div>
              <div className="flex items-center gap-2 text-white font-semibold text-sm mb-1">
                <Code2 className="w-4 h-4 text-red-400" />
                <span>Full Stack Web</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Modern interfaces &amp; scalable backends with React.js, Node.js, Java &amp; C++.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 1.1, ease: EASE_EXPO }}
              className="p-4 rounded-xl bg-[#0b0b12]/85 backdrop-blur-md border border-white/10 hover:border-purple-500/45 transition-colors duration-300"
            >
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-zinc-400 mb-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                <span>FOCUS_02</span>
              </div>
              <div className="flex items-center gap-2 text-white font-semibold text-sm mb-1">
                <Layers className="w-4 h-4 text-purple-400" />
                <span>SaaS &amp; Products</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Shipping real-world digital products like Shadowcast &amp; Bookflow.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
