"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

/**
 * Floating Back-to-Top arrow button that appears after scrolling down.
 */
export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 450);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollUp}
          data-interactive
          aria-label="Scroll to top"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          whileHover={{ y: -3 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.32, 1] }}
          className="fixed bottom-6 right-6 z-40 group flex items-center gap-2 px-3.5 py-3 rounded-full bg-[#0b0b12]/95 border border-red-500/40 hover:border-red-500 text-white shadow-[0_8px_28px_rgba(0,0,0,0.6),0_0_20px_rgba(239,68,68,0.2)] transition-colors"
        >
          <ArrowUp className="w-4 h-4 text-red-400 group-hover:-translate-y-0.5 transition-transform" />
          <span className="hidden sm:inline font-mono text-[10px] tracking-widest uppercase text-zinc-200">
            TOP
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
