"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Film,
  Sparkles,
  Zap,
} from "lucide-react";
import { useRef } from "react";

const HERO_WORDS = ["CUT", "THE", "CHAOS."];

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  return (
    <section
      ref={containerRef}
      className="relative z-10 min-h-screen flex flex-col justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8"
    >
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="mx-auto max-w-7xl w-full grid gap-12 lg:grid-cols-12 items-center"
      >
        {/* Left Column: Cinematic Headline & CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#ff2e93]/35 bg-[#ff2e93]/10 px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.18em] text-[#ff85c0]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#00f0ff]" />
            Phase 1 Preview &bull; GTA VI Creator Clipping Studio
          </motion.div>

          <h1 className="mt-6 font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-extrabold leading-[0.94] tracking-tight text-white">
            <span className="flex flex-wrap gap-x-4">
              {HERO_WORDS.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 34 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.12 + idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <motion.span
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-1 block bg-gradient-to-r from-[#00f0ff] via-[#ff2e93] to-[#a855f7] bg-clip-text text-transparent drop-shadow-[0_0_32px_rgba(255,46,147,0.35)]"
            >
              OWN THE FEED.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-6 max-w-2xl text-base sm:text-lg text-white/75 leading-relaxed"
          >
            Turn hours of authorized GTA VI gameplay recordings into high-energy{" "}
            <span className="text-white font-semibold">9:16</span> and{" "}
            <span className="text-white font-semibold">16:9</span> highlight
            clips. Designed for streamers and viewers—with smart moment
            detection, crisp animated captions, and 3 free successful downloads
            every month.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.68 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/dashboard"
              className="group relative inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#ff2e93] via-[#c026d3] to-[#7c3aed] px-7 py-4 text-sm sm:text-base font-bold text-white shadow-[0_0_35px_rgba(255,46,147,0.5)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_45px_rgba(0,240,255,0.55)]"
            >
              Open Dashboard Shell
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <a
              href="#clip-showcase"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-sm sm:text-base font-semibold text-white/90 backdrop-blur-md transition-all hover:border-[#00f0ff]/60 hover:bg-[#00f0ff]/10 hover:text-white"
            >
              <Film className="h-4 w-4 text-[#00f0ff]" />
              Preview Clip Formats
            </a>
          </motion.div>

          {/* Compact Trust & Ethics Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.82 }}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono uppercase tracking-wider text-white/55"
          >
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#00f0ff] shadow-[0_0_10px_#00f0ff]" />
              Authorized Uploads Only
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#ff2e93] shadow-[0_0_10px_#ff2e93]" />
              3 Free Downloads / Month
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#a855f7] shadow-[0_0_10px_#a855f7]" />
              9:16 &amp; 16:9 Exports
            </span>
          </motion.div>
        </div>

        {/* Right Column: Cinematic Vice Telemetry Frame (UI Mockup) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative vice-glass vice-border-glow rounded-3xl border border-white/15 p-5 sm:p-6 overflow-hidden">
            {/* Ambient corner glow */}
            <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#ff2e93]/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-[#00f0ff]/20 blur-3xl" />

            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff2e93]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffb86c]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#00f0ff]" />
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
                UI Concept &bull; Highlight HUD
              </span>
            </div>

            {/* Simulated Vice Frame */}
            <div className="mt-4 relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#160b29] via-[#0c0a18] to-[#05121d] p-4 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <span className="rounded-lg bg-black/55 border border-[#ff2e93]/40 px-2.5 py-1 font-mono text-[11px] text-[#ff85c0]">
                  REC &bull; 1080p60
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#00f0ff]/15 border border-[#00f0ff]/40 px-2.5 py-1 font-mono text-[11px] text-[#00f0ff]">
                  <Zap className="h-3 w-3" />
                  Hype Score 98
                </span>
              </div>

              {/* Stylized Neon Horizon inside Monitor */}
              <div className="my-auto flex flex-col items-center text-center">
                <div className="h-14 w-14 rounded-full bg-gradient-to-b from-[#ff2e93] via-[#a855f7] to-[#00f0ff] opacity-80 blur-[1px] shadow-[0_0_30px_rgba(255,46,147,0.65)]" />
                <p className="mt-3 font-display text-lg sm:text-xl font-extrabold uppercase tracking-wide text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                  &ldquo;WATCH THAT BRIDGE JUMP!&rdquo;
                </p>
                <span className="mt-1 font-mono text-[11px] uppercase tracking-widest text-[#00f0ff]">
                  Auto-Caption Preview &bull; 9:16 Ready
                </span>
              </div>

              {/* Mini Timeline Bars */}
              <div className="flex items-end gap-1 h-7">
                {[28, 45, 35, 72, 95, 88, 42, 60, 92, 100, 64, 38, 75, 50, 30].map(
                  (height, idx) => (
                    <motion.div
                      key={idx}
                      animate={{ height: [`${height}%`, `${Math.max(20, height - 20)}%`, `${height}%`] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        delay: idx * 0.08,
                        ease: "easeInOut",
                      }}
                      className={`flex-1 rounded-t-sm ${
                        height > 80
                          ? "bg-gradient-to-t from-[#ff2e93] to-[#00f0ff]"
                          : "bg-white/20"
                      }`}
                    />
                  )
                )}
              </div>
            </div>

            {/* Telemetry Readout */}
            <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
                <p className="font-mono text-[10px] uppercase text-white/45">
                  Formats
                </p>
                <p className="mt-0.5 text-xs font-bold text-white">
                  9:16 &bull; 16:9
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
                <p className="font-mono text-[10px] uppercase text-white/45">
                  Engine Plan
                </p>
                <p className="mt-0.5 text-xs font-bold text-[#00f0ff]">
                  Python + FFmpeg
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
                <p className="font-mono text-[10px] uppercase text-white/45">
                  Free Tier
                </p>
                <p className="mt-0.5 text-xs font-bold text-[#ff85c0]">
                  3 / Month
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Hint */}
      <motion.a
        href="#how-it-works"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="mx-auto mt-10 flex flex-col items-center gap-1 text-xs font-mono uppercase tracking-[0.2em] text-white/45 hover:text-white transition-colors"
      >
        Scroll
        <ChevronDown className="h-4 w-4 text-[#00f0ff]" />
      </motion.a>
    </section>
  );
}
