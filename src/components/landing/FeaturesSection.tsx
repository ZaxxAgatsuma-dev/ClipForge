"use client";

import { motion } from "framer-motion";
import {
  FolderKanban,
  Layers,
  LockKeyhole,
  SlidersHorizontal,
  Sparkles,
  Tv,
} from "lucide-react";

const FEATURES = [
  {
    icon: Tv,
    title: "9:16 & 16:9 Ready",
    description:
      "Export vertical cuts for TikTok, Reels, and YouTube Shorts or crisp 16:9 highlights—from the exact same gameplay source.",
    span: "lg:col-span-2",
    accent: "text-[#00f0ff]",
  },
  {
    icon: Sparkles,
    title: "Animated Neon Captions",
    description:
      "Word-timed dynamic subtitles with Vice-inspired color presets, bold readability outlines, and future custom font controls.",
    span: "lg:col-span-1",
    accent: "text-[#ff2e93]",
  },
  {
    icon: SlidersHorizontal,
    title: "Precision Trim Controls",
    description:
      "AI proposes the cut; you own the timing. Nudge start and end markers before committing a render or download.",
    span: "lg:col-span-1",
    accent: "text-[#a855f7]",
  },
  {
    icon: FolderKanban,
    title: "Creator Clip Library",
    description:
      "Organize sessions, keep favorite moments searchable, and revisit past exports from your personal creator vault.",
    span: "lg:col-span-1",
    accent: "text-[#00f0ff]",
  },
  {
    icon: LockKeyhole,
    title: "Authorized Footage Ethics",
    description:
      "Built strictly for recordings you capture or own permission for—respecting platform rules with zero scraping or DRM bypass.",
    span: "lg:col-span-1",
    accent: "text-[#ff85c0]",
  },
  {
    icon: Layers,
    title: "Modular Python + FFmpeg Core",
    description:
      "Cleanly separated UI and upcoming worker architecture so real video processing plugs in cleanly without rebuilding the app.",
    span: "lg:col-span-3",
    accent: "text-[#c084fc]",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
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
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#ff2e93]">
            04 // Studio Capabilities
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Engineered for{" "}
            <span className="bg-gradient-to-r from-[#00f0ff] via-[#ff2e93] to-[#a855f7] bg-clip-text text-transparent">
              Streamers &amp; Viewers.
            </span>
          </h2>
          <p className="mt-4 text-white/70 text-base sm:text-lg leading-relaxed">
            Every tool in ClipForge is shaped around fast turnaround, zero
            clutter, and creator control.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className={`group vice-glass rounded-3xl border border-white/10 p-7 transition-all duration-300 hover:border-white/25 hover:-translate-y-1 ${feature.span}`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black/50">
                  <Icon className={`h-5 w-5 ${feature.accent}`} />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm text-white/65 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
