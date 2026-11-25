"use client";

import { motion } from "framer-motion";
import { Cpu, Scissors, UploadCloud } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Upload Authorized Footage",
    subtitle: "Raw OBS / ShadowPlay / Creator VODs",
    description:
      "Drop your own gameplay recordings or connect permitted VOD exports you own. Zero scraping, zero DRM workarounds.",
    icon: UploadCloud,
    accent: "from-[#00f0ff] to-[#3b82f6]",
    glow: "group-hover:shadow-[0_0_35px_rgba(0,240,255,0.22)]",
  },
  {
    number: "02",
    title: "AI Scans Every Chaos Spike",
    subtitle: "Audio + Speech + Visual Motion",
    description:
      "Our upcoming Python + FFmpeg pipeline analyzes loudness peaks, excited voice reactions, and rapid scene action to surface top moments.",
    icon: Cpu,
    accent: "from-[#ff2e93] to-[#a855f7]",
    glow: "group-hover:shadow-[0_0_35px_rgba(255,46,147,0.25)]",
  },
  {
    number: "03",
    title: "Trim, Style & Export",
    subtitle: "9:16 Vertical or 16:9 Widescreen",
    description:
      "Fine-tune clip boundaries, pick animated neon captions, and export crisp MP4s ready for TikTok, Reels, and YouTube Shorts.",
    icon: Scissors,
    accent: "from-[#a855f7] to-[#00f0ff]",
    glow: "group-hover:shadow-[0_0_35px_rgba(168,85,247,0.25)]",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#00f0ff]">
            01 // Workflow Blueprint
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            From 3-Hour Session to{" "}
            <span className="bg-gradient-to-r from-[#ff2e93] to-[#00f0ff] bg-clip-text text-transparent">
              Viral Cut in Minutes.
            </span>
          </h2>
          <p className="mt-4 text-white/70 text-base sm:text-lg leading-relaxed">
            Built so streamers and editors skip hours of manual scrubbing and go
            straight to the best Vice City moments.
          </p>
        </motion.div>

        <div className="mt-14 relative grid gap-6 lg:grid-cols-3">
          {/* Connecting desktop neon beam */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="hidden lg:block absolute top-14 left-12 right-12 h-[2px] origin-left bg-gradient-to-r from-[#00f0ff]/50 via-[#ff2e93]/60 to-[#a855f7]/50"
          />

          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className={`group relative vice-glass rounded-3xl border border-white/10 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 ${step.glow}`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${step.accent} p-[1.5px]`}
                  >
                    <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#080810]">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                  </div>
                  <span className="font-mono text-2xl font-bold text-white/20 group-hover:text-white/50 transition-colors">
                    {step.number}
                  </span>
                </div>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff85c0]">
                  {step.subtitle}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm text-white/65 leading-relaxed">
                  {step.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
