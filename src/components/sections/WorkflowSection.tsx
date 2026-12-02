"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, Code2, Sparkles, Rocket, CheckCircle2, Terminal } from "lucide-react";
import { SectionTransition } from "@/components/motion/SectionTransition";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

const STAGES = [
  {
    id: "01",
    tag: "PHASE 01 // ARCHITECTURE",
    title: "Discover & System Design",
    icon: Compass,
    summary:
      "Every product starts with clear requirements, data modeling, and component architecture before a single line of code is written.",
    deliverables: [
      "User flow mapping & wireframes",
      "Database schema & REST/API contracts",
      "Scalable folder & state architecture",
    ],
    tools: ["System Design", "Data Modeling", "UI Wireframing"],
    snippet: `// 01. Define core domain & contracts\ninterface ProjectBlueprint {\n  stack: ["Next.js", "Node.js", "TypeScript"];\n  latencyTarget: "< 50ms";\n  responsive: true;\n}`,
  },
  {
    id: "02",
    tag: "PHASE 02 // IMPLEMENTATION",
    title: "Core Full-Stack Engineering",
    icon: Code2,
    summary:
      "Building clean, modular frontend components and resilient backend services with strict typing and reusable logic.",
    deliverables: [
      "Modular React.js & Next.js UI components",
      "Backend APIs & business logic in Node.js / Java",
      "Performance-critical algorithms in C++ / JS",
    ],
    tools: ["React.js", "Node.js", "Java", "C++", "JavaScript"],
    snippet: `// 02. Clean modular execution\nexport async function createBooking(payload: BookingInput) {\n  const validated = verifySlot(payload);\n  return await persistRecord(validated);\n}`,
  },
  {
    id: "03",
    tag: "PHASE 03 // MOTION & UX",
    title: "Interactive Motion & Polish",
    icon: Sparkles,
    summary:
      "Adding GPU-composited Framer Motion transitions, clip-path reveals, and responsive layouts without sacrificing 60 FPS smoothness.",
    deliverables: [
      "Compositor-only transforms & opacity reveals",
      "Mobile-first responsive breakpoints",
      "Accessibility & reduced-motion support",
    ],
    tools: ["Framer Motion", "Tailwind CSS", "CSS", "HTML"],
    snippet: `// 03. GPU-composited reveal\n<motion.div\n  initial={{ opacity: 0, y: 24 }}\n  whileInView={{ opacity: 1, y: 0 }}\n  transition={{ duration: 0.75, ease: [0.16, 1, 0.32, 1] }}\n/>`,
  },
  {
    id: "04",
    tag: "PHASE 04 // SHIP & SCALE",
    title: "Test, Optimize & Deploy",
    icon: Rocket,
    summary:
      "Verifying type safety, eliminating bundle bloat, and shipping through automated GitHub & Vercel CI/CD pipelines.",
    deliverables: [
      "Zero-error TypeScript & production build checks",
      "Cross-browser & mobile viewport testing",
      "Automated GitHub -> Vercel production deploys",
    ],
    tools: ["Git & GitHub", "Vercel CI/CD", "TypeScript"],
    snippet: `# 04. Production verification pipeline\n$ npx tsc --noEmit\n$ npm run build\n$ git push origin main  # -> Live on Vercel`,
  },
];

export function WorkflowSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STAGES[activeIdx];
  const ActiveIcon = current.icon;

  return (
    <SectionTransition id="workflow">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 space-y-3">
          <RevealOnScroll duration={0.45} y={12}>
            <span className="font-mono text-xs tracking-[0.16em] text-red-400 uppercase">
              // 03.00 // HOW WE BUILD
            </span>
          </RevealOnScroll>

          <AnimatedHeading
            text="Coding Workflow & Process"
            as="h2"
            className="font-editorial text-3xl md:text-5xl font-extrabold tracking-tight text-white"
          />

          <RevealOnScroll delay={0.1} duration={0.6} y={14}>
            <p className="text-zinc-400 max-w-2xl text-base">
              From first-principles architecture to production deployment — inspect how we
              engineer fast, maintainable software at{" "}
              <a
                href="https://degitex.in"
                target="_blank"
                rel="noopener noreferrer"
                data-interactive
                className="text-red-400 hover:text-red-300 underline underline-offset-4"
              >
                degitex.in
              </a>
              .
            </p>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Clickable 4-Step Pipeline */}
          <div className="lg:col-span-5 space-y-3">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === activeIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  data-interactive
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-start gap-4 ${
                    isActive
                      ? "bg-red-500/10 border-red-500/50 shadow-[0_0_24px_rgba(239,68,68,0.12)]"
                      : "bg-[#0b0b10]/85 border-white/10 hover:border-white/25"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? "bg-red-500/20 border-red-500/40 text-red-400"
                        : "bg-white/[0.03] border-white/10 text-zinc-400"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-widest text-red-400 mb-0.5">
                      {stage.tag}
                    </div>
                    <div className="font-semibold text-sm sm:text-base text-white">
                      {stage.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Animated Stage Detail & Code Blueprint */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.32, 1] }}
                className="rounded-2xl bg-[#0a0a10]/95 border border-white/10 p-6 md:p-8 space-y-6"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400">
                      <ActiveIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-widest text-red-400">
                        {current.tag}
                      </div>
                      <h3 className="font-editorial text-xl font-bold text-white">
                        {current.title}
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-zinc-500">STEP {current.id}/04</span>
                </div>

                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  {current.summary}
                </p>

                <div className="space-y-2.5">
                  <div className="font-mono text-[10px] tracking-widest text-zinc-400 uppercase">
                    Key Deliverables
                  </div>
                  {current.deliverables.map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-sm text-zinc-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Technical Code Snippet Preview */}
                <div className="rounded-xl bg-[#050507] border border-white/10 p-4 overflow-x-auto">
                  <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-500 mb-2.5">
                    <Terminal className="w-3.5 h-3.5 text-red-400" />
                    <span>WORKFLOW_BLUEPRINT.TS</span>
                  </div>
                  <pre className="font-mono text-xs text-zinc-300 leading-relaxed whitespace-pre">
                    {current.snippet}
                  </pre>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {current.tools.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono text-[11px] px-3 py-1 rounded-md bg-white/[0.04] border border-white/10 text-zinc-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </SectionTransition>
  );
}
