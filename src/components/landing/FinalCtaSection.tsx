"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[2rem] border border-white/15 vice-glass vice-border-glow px-6 py-14 sm:px-14 sm:py-20 text-center"
        >
          {/* Neon Horizon Glow Inside Card */}
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-96 rounded-full bg-gradient-to-r from-[#ff2e93]/35 via-[#a855f7]/35 to-[#00f0ff]/35 blur-3xl" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00f0ff]/35 bg-[#00f0ff]/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#00f0ff]">
              <Sparkles className="h-3.5 w-3.5" />
              Ready for Phase 1 Testing
            </span>

            <h2 className="mt-6 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              Step Inside the{" "}
              <span className="bg-gradient-to-r from-[#ff2e93] via-[#c026d3] to-[#00f0ff] bg-clip-text text-transparent">
                ClipForge Studio.
              </span>
            </h2>

            <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg text-white/70 leading-relaxed">
              Explore the Phase 1 dashboard shell, review the modular project
              layout, and verify everything runs smoothly on your machine before
              we build the backend upload &amp; FFmpeg pipeline.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/dashboard"
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#ff2e93] via-[#c026d3] to-[#7c3aed] px-8 py-4 text-base font-bold text-white shadow-[0_0_35px_rgba(255,46,147,0.45)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_45px_rgba(0,240,255,0.5)]"
              >
                Launch Dashboard Shell
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#how-it-works"
                className="rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-base font-semibold text-white/85 hover:border-white/30 hover:text-white transition-colors"
              >
                Review Workflow
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
