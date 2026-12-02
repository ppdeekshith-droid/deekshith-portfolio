"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setEntered(true), 450);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#050507] text-[#f4f4f6] overflow-x-hidden">
        {/* Opening Dark Curtain (00:00 -> 00:02 reveal) */}
        <AnimatePresence>
          {!entered && (
            <motion.div
              key="opening-curtain"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.32, 1] }}
              className="fixed inset-0 z-[100] bg-[#030305] flex items-center justify-center pointer-events-none"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-zinc-400"
              >
                <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_12px_#ef4444]" />
                <span>INITIALIZING_PORTFOLIO</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ambient Deep Purple & Red Lighting + Technical Grid */}
        <div
          className="fixed inset-0 z-0 pointer-events-none bg-tech-grid opacity-80"
          style={{
            maskImage: "radial-gradient(circle at 50% 30%, black 35%, transparent 85%)",
          }}
          aria-hidden="true"
        />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.65, 0.45] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="fixed -top-48 -right-32 w-[620px] h-[620px] rounded-full pointer-events-none z-0 blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(109,40,217,0.22) 0%, rgba(239,68,68,0.12) 55%, transparent 75%)",
          }}
          aria-hidden="true"
        />
        <motion.div
          animate={{ scale: [1, 1.06, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="fixed -bottom-56 -left-40 w-[560px] h-[560px] rounded-full pointer-events-none z-0 blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(220,38,38,0.16) 0%, rgba(76,29,149,0.2) 60%, transparent 75%)",
          }}
          aria-hidden="true"
        />

        {/* Desktop Custom Cursor + Ambient Cursor Swarm */}
        <CustomCursor swarmReady={entered} />

        {/* Navigation */}
        <Navbar />

        {/* Main Content */}
        <main className="relative z-20">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </main>
      </div>
    </SmoothScroll>
  );
}
