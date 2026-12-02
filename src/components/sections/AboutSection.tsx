"use client";

import { GraduationCap, Code2, Sparkles } from "lucide-react";
import { SectionTransition } from "@/components/motion/SectionTransition";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

const PILLARS = [
  {
    icon: Code2,
    title: "Full Stack Engineering",
    desc: "Designing end-to-end web applications from clean UI interfaces to resilient backend APIs.",
    accent: "text-red-400 bg-red-500/10 border-red-500/20",
  },
  {
    icon: Sparkles,
    title: "SaaS & Product Craft",
    desc: "Focused on building practical, user-centric SaaS products and interactive digital experiences.",
    accent: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  },
  {
    icon: GraduationCap,
    title: "BCA Graduate – 2024",
    desc: "Strong computer science fundamentals in data structures, OOP, and modern web architecture.",
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
];

export function AboutSection() {
  return (
    <SectionTransition id="about">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 space-y-3">
          <RevealOnScroll duration={0.45} y={12}>
            <span className="font-mono text-xs tracking-[0.16em] text-red-400 uppercase">
              // 01.00 // ABOUT
            </span>
          </RevealOnScroll>

          <AnimatedHeading
            text="DEEKSHITH CH"
            as="h2"
            className="font-editorial text-3xl md:text-5xl font-extrabold tracking-tight text-white"
          />

          <RevealOnScroll delay={0.12} duration={0.6} y={14}>
            <p className="font-mono text-xs md:text-sm tracking-wider text-zinc-400">
              Full Stack Developer | Software Developer &bull;{" "}
              <span className="text-red-400">BCA Graduate – 2024</span>
            </p>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Independent Paragraph & Quote Animations */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatedText
              text="I am a developer interested in building innovative software, SaaS products and modern digital experiences."
              delay={0.1}
              className="text-lg md:text-xl text-zinc-200 leading-relaxed"
            />

            <RevealOnScroll delay={0.22} duration={0.8} y={20}>
              <p className="text-zinc-400 text-base leading-relaxed">
                With a foundation in <span className="text-white font-medium">Java</span>,{" "}
                <span className="text-white font-medium">C++</span>, and modern{" "}
                <span className="text-white font-medium">JavaScript / React.js / Node.js</span>{" "}
                ecosystems, I focus on turning complex ideas into clean, fast, and dependable
                software.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={0.32} duration={0.8} y={20}>
              <blockquote className="p-5 rounded-r-xl border-l-2 border-red-500 bg-red-500/[0.05] text-zinc-200 text-sm md:text-base leading-relaxed">
                &ldquo;Focused on clean architecture, responsive motion design, and shipping
                real-world software that people genuinely enjoy using.&rdquo;
              </blockquote>
            </RevealOnScroll>
          </div>

          {/* Supporting Elements */}
          <div className="lg:col-span-5 space-y-4">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <RevealOnScroll key={item.title} delay={0.15 + idx * 0.1} duration={0.75} y={22}>
                  <div className="group p-5 rounded-xl bg-[#0b0b10]/85 border border-white/10 hover:border-red-500/40 transition-all duration-300 flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${item.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-base mb-1 group-hover:text-red-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </SectionTransition>
  );
}
