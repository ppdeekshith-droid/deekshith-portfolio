"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  Smartphone,
  Wifi,
  Calendar,
  Clock,
  CheckCircle2,
  Globe,
  Cpu,
  Zap,
} from "lucide-react";
import { SectionTransition } from "@/components/motion/SectionTransition";
import { AnimatedHeading } from "@/components/motion/AnimatedHeading";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { ProjectCard } from "@/components/motion/ProjectCard";

export function ProjectsSection() {
  return (
    <SectionTransition id="projects">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 space-y-3">
          <RevealOnScroll duration={0.45} y={12}>
            <span className="font-mono text-xs tracking-[0.16em] text-red-400 uppercase">
              // 04.00 // SELECTED WORK
            </span>
          </RevealOnScroll>

          <AnimatedHeading
            text="Project Showcase"
            as="h2"
            className="font-editorial text-3xl md:text-5xl font-extrabold tracking-tight text-white"
          />

          <RevealOnScroll delay={0.1} duration={0.6} y={14}>
            <p className="text-zinc-400 max-w-xl text-base">
              Production software, digital platforms, and SaaS products engineered with
              performance, clarity, and modern user experience.
            </p>
          </RevealOnScroll>
        </div>

        <div className="space-y-10">
          {/* MAIN PLATFORM — DEGITEX DIGITAL TECHNOLOGIES */}
          <ProjectCard
            indexLabel="MAIN PLATFORM // DIGITAL TECHNOLOGIES"
            title="DEGITEX"
            subtitle="https://degitex.in"
            description="Our flagship digital technologies & engineering studio delivering modern web platforms, scalable SaaS architectures, and custom software solutions."
            tags={["Next.js", "Full Stack", "Digital Technologies", "SaaS Engineering"]}
            href="https://degitex.in"
            linkLabel="Visit degitex.in"
            delay={0.04}
            mockup={
              <div className="p-6 aspect-[16/10] flex flex-col justify-between bg-gradient-to-br from-[#120b16] via-[#07070b] to-[#1a090d]">
                <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
                  <span className="flex items-center gap-2 text-red-400">
                    <Globe className="w-3.5 h-3.5 animate-pulse" />
                    DEGITEX.IN // DIGITAL TECHNOLOGIES
                  </span>
                  <span className="px-2 py-0.5 rounded bg-red-500/15 text-red-300 border border-red-500/30">
                    LIVE STUDIO
                  </span>
                </div>

                <div className="my-auto space-y-3">
                  <div className="p-4 rounded-xl border border-white/10 bg-black/50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-red-500/15 border border-red-500/30 flex items-center justify-center">
                        <Cpu className="w-4 h-4 text-red-400" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">
                          Digital Engineering Studio
                        </div>
                        <div className="font-mono text-[10px] text-zinc-400">
                          Web Apps • SaaS • Custom Software
                        </div>
                      </div>
                    </div>
                    <Zap className="w-4 h-4 text-purple-400" />
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 font-mono text-[10px]">
                    {["ARCHITECTURE", "FRONTEND", "DEPLOYMENT"].map((step) => (
                      <div
                        key={step}
                        className="px-3 py-2 rounded-lg bg-white/[0.03] border border-white/10 text-zinc-300 text-center"
                      >
                        {step}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 border-t border-white/10 pt-3">
                  <span>DIGITAL TECHNOLOGIES</span>
                  <span>DEGITEX.IN</span>
                </div>
              </div>
            }
          />

          {/* PROJECT 01 — SHADOWCAST */}
          <ProjectCard
            indexLabel="PROJECT 01 // SCREEN MIRRORING SOFTWARE"
            title="SHADOWCAST"
            subtitle="https://shadowcast.in"
            description="High-performance screen mirroring software engineered for seamless, low-latency device casting and real-time display synchronization."
            tags={["Screen Mirroring", "Low Latency", "Desktop & Mobile", "Real-Time Sync"]}
            href="https://shadowcast.in"
            linkLabel="Visit shadowcast.in"
            delay={0.08}
            mockup={
              <div className="p-6 aspect-[16/10] flex flex-col justify-between bg-gradient-to-br from-[#0e0e16] via-[#07070b] to-[#16080c]">
                <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
                  <span className="flex items-center gap-2 text-red-400">
                    <Wifi className="w-3.5 h-3.5 animate-pulse" />
                    SHADOWCAST // STREAM ACTIVE
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">
                    60 FPS
                  </span>
                </div>

                <div className="flex items-center justify-center gap-6 my-auto">
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-24 h-36 rounded-xl border border-red-500/40 bg-black/60 p-2 flex flex-col justify-between shadow-lg shadow-red-500/10"
                  >
                    <div className="h-1.5 w-8 mx-auto rounded-full bg-white/20" />
                    <div className="space-y-1.5">
                      <div className="h-2 w-full rounded bg-red-500/40" />
                      <div className="h-2 w-3/4 rounded bg-white/10" />
                      <div className="h-8 w-full rounded bg-white/5 border border-white/10" />
                    </div>
                    <Smartphone className="w-3.5 h-3.5 text-red-400 mx-auto" />
                  </motion.div>

                  <div className="flex items-center gap-1.5">
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        animate={{ opacity: [0.25, 1, 0.25], scale: [0.85, 1.15, 0.85] }}
                        transition={{
                          duration: 1.4,
                          repeat: Infinity,
                          delay: dot * 0.2,
                        }}
                        className="h-1.5 w-1.5 rounded-full bg-red-500"
                      />
                    ))}
                  </div>

                  <motion.div
                    animate={{ y: [0, 4, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-44 h-28 rounded-xl border border-white/15 bg-black/70 p-3 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between">
                      <Monitor className="w-4 h-4 text-zinc-300" />
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="h-12 rounded bg-gradient-to-r from-red-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center font-mono text-[10px] text-zinc-300">
                      MIRRORING_DISPLAY
                    </div>
                  </motion.div>
                </div>

                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 border-t border-white/10 pt-3">
                  <span>PROTOCOL: LOW-LATENCY CAST</span>
                  <span>SHADOWCAST.IN</span>
                </div>
              </div>
            }
          />

          {/* PROJECT 02 — BOOKFLOW */}
          <ProjectCard
            indexLabel="PROJECT 02 // SAAS BOOKING PLATFORM"
            title="BOOKFLOW"
            subtitle="SaaS Booking Management Platform"
            description="A modern SaaS booking management platform built to streamline appointment scheduling, client workflows, and real-time availability management."
            tags={["React.js", "Node.js", "SaaS Architecture", "Scheduling Engine"]}
            linkLabel="SaaS Case Study"
            delay={0.12}
            mockup={
              <div className="p-6 aspect-[16/10] flex flex-col justify-between bg-gradient-to-br from-[#0e0c18] via-[#07070b] to-[#130912]">
                <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
                  <span className="flex items-center gap-2 text-purple-300">
                    <Calendar className="w-3.5 h-3.5" />
                    BOOKFLOW // SAAS WORKSPACE
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                    LIVE SLOTS
                  </span>
                </div>

                <div className="space-y-2.5 my-auto">
                  {[
                    { time: "10:00 AM", label: "Product Architecture Review", status: "Confirmed" },
                    { time: "01:30 PM", label: "Client Onboarding Session", status: "Scheduled" },
                    { time: "04:00 PM", label: "Sprint Planning Sync", status: "Confirmed" },
                  ].map((slot, i) => (
                    <motion.div
                      key={slot.time}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.5, delay: 0.25 + i * 0.12 }}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/10"
                    >
                      <div className="flex items-center gap-3">
                        <Clock className="w-3.5 h-3.5 text-red-400" />
                        <span className="font-mono text-[11px] text-zinc-400">{slot.time}</span>
                        <span className="text-xs text-zinc-200 font-medium">{slot.label}</span>
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
                        <CheckCircle2 className="w-3 h-3" />
                        {slot.status}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 border-t border-white/10 pt-3">
                  <span>MULTI-TENANT SCHEDULING</span>
                  <span>BOOKFLOW SAAS</span>
                </div>
              </div>
            }
          />
        </div>
      </div>
    </SectionTransition>
  );
}
