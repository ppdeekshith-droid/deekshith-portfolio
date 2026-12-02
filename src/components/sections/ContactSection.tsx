"use client";

import { useState } from "react";
import { Mail, Copy, Check, ArrowUpRight } from "lucide-react";
import { SectionTransition } from "@/components/motion/SectionTransition";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { MagneticButton } from "@/components/motion/MagneticButton";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const email = "ppdeekshith@gmail.com";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <SectionTransition id="contact" className="pb-16">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <RevealOnScroll duration={0.45} y={12}>
          <span className="font-mono text-xs tracking-[0.18em] text-red-400 uppercase">
            // 04.00 // DIRECT UPLINK
          </span>
        </RevealOnScroll>

        <div className="mt-4 mb-6">
          <AnimatedHeading
            text="LET'S BUILD SOMETHING"
            as="h2"
            className="font-editorial text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white"
          />
          <AnimatedHeading
            text="EXTRAORDINARY."
            as="h2"
            delay={0.18}
            className="font-editorial text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-red-500 mt-2"
          />
        </div>

        <RevealOnScroll delay={0.2} duration={0.7} y={16}>
          <p className="text-zinc-400 text-base md:text-lg max-w-xl mx-auto mb-10">
            Open for full-stack software development, SaaS product engineering, and
            collaborative digital builds.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.3} duration={0.75} y={18}>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <button
              type="button"
              onClick={handleCopy}
              data-interactive
              className="inline-flex items-center gap-3 px-5 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-red-500/50 font-mono text-xs sm:text-sm text-white transition-all duration-300"
            >
              <Mail className="w-4 h-4 text-red-400" />
              <span>{email}</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-500/15 text-red-300 text-[10px]">
                {copied ? (
                  <>
                    <Check className="w-3 h-3" /> COPIED
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" /> COPY
                  </>
                )}
              </span>
            </button>

            <MagneticButton
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-mono text-xs font-semibold tracking-widest uppercase shadow-lg shadow-red-600/25 border border-red-400/30 transition-all"
            >
              <span>Send Email</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.35} duration={0.7} y={12}>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://degitex.in"
              target="_blank"
              rel="noopener noreferrer"
              data-interactive
              className="font-mono text-xs px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 hover:border-red-500/40 text-zinc-300 hover:text-white transition-colors"
            >
              degitex.in
            </a>
            <a
              href="https://shadowcast.in"
              target="_blank"
              rel="noopener noreferrer"
              data-interactive
              className="font-mono text-xs px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 hover:border-red-500/40 text-zinc-300 hover:text-white transition-colors"
            >
              shadowcast.in
            </a>
            <a
              href={`mailto:${email}`}
              data-interactive
              className="font-mono text-xs px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 hover:border-red-500/40 text-zinc-300 hover:text-white transition-colors"
            >
              ppdeekshith@gmail.com
            </a>
          </div>
        </RevealOnScroll>
      </div>

      {/* Sophisticated Footer */}
      <footer className="mt-24 pt-8 border-t border-white/10 mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-zinc-500">
        <span>&copy; 2026 DEEKSHITH CH &mdash; FULL STACK DEVELOPER</span>
        <span className="flex items-center gap-2 text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span>NEXT.JS &bull; FRAMER MOTION &bull; TAILWIND</span>
        </span>
      </footer>
    </SectionTransition>
  );
}
