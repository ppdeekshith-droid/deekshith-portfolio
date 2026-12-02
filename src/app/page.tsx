"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { ScrollToTop } from "@/components/motion/ScrollToTop";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setEntered(true), 350);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div className="relative min-h-screen bg-[#050507] text-[#f4f4f6] overflow-x-hidden">
          {/* Opening Dark Curtain */}
          <AnimatePresence>
            {!entered && (
              <motion.div
                key="opening-curtain"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.32, 1] }}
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

          {/* Static GPU-friendly Ambient Lighting (no expensive CSS blur filter repaints) */}
          <div
            className="fixed inset-0 z-0 pointer-events-none bg-tech-grid opacity-75"
            style={{
              maskImage: "radial-gradient(circle at 50% 30%, black 35%, transparent 85%)",
            }}
            aria-hidden="true"
          />
          <div
            className="fixed inset-0 pointer-events-none z-0"
            style={{
              background:
                "radial-gradient(700px circle at 88% 8%, rgba(109,40,217,0.16), transparent 65%), radial-gradient(650px circle at 10% 92%, rgba(220,38,38,0.12), transparent 65%)",
            }}
            aria-hidden="true"
          />

          {/* Desktop Custom Cursor + Lightweight Cursor Swarm */}
          <CustomCursor swarmReady={entered} />

          {/* Navigation */}
          <Navbar />

          {/* Floating Scroll-to-Top Arrow */}
          <ScrollToTop />

          {/* Main Content */}
          <main className="relative z-20">
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <WorkflowSection />
            <ProjectsSection />
            <ContactSection />
          </main>
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
}
