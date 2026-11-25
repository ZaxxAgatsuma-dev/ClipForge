"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Monitor,
  Smartphone,
  Sparkles,
  Subtitles,
  Timer,
} from "lucide-react";
import { CAPTION_STYLES, SHOWCASE_MOMENTS } from "@/lib/constants";
import type { CaptionStyleId, ClipAspectRatio } from "@/types/clipforge";

export function ClipShowcaseSection() {
  const [selectedMomentId, setSelectedMomentId] = useState(
    SHOWCASE_MOMENTS[0].id
  );
  const [aspectRatio, setAspectRatio] = useState<ClipAspectRatio>("9:16");
  const [captionStyle, setCaptionStyle] = useState<CaptionStyleId>("vice-neon");
  const [facecamSplit, setFacecamSplit] = useState(true);

  const activeMoment =
    SHOWCASE_MOMENTS.find((m) => m.id === selectedMomentId) ??
    SHOWCASE_MOMENTS[0];
  const activeCaption = CAPTION_STYLES[captionStyle];

  return (
    <section
      id="clip-showcase"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#00f0ff]">
              03 // Interactive UI Preview
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Clip Preview{" "}
              <span className="bg-gradient-to-r from-[#ff2e93] to-[#a855f7] bg-clip-text text-transparent">
                Showcase.
              </span>
            </h2>
            <p className="mt-4 text-white/70 text-base sm:text-lg leading-relaxed">
              Test how ClipForge switches between vertical Shorts and
              widescreen YouTube cuts with animated neon caption styles.
            </p>
          </div>

          <span className="self-start lg:self-auto rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white/65">
            Sample UI Preview &bull; No Video Processing Yet
          </span>
        </motion.div>

        {/* Interactive Studio Preview Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Suggested Moment Selector */}
            <div className="vice-glass rounded-3xl border border-white/10 p-5">
              <p className="font-mono text-xs uppercase tracking-widest text-white/55 mb-3">
                1. Sample Suggested Moments
              </p>
              <div className="space-y-2.5">
                {SHOWCASE_MOMENTS.map((moment) => {
                  const isActive = moment.id === activeMoment.id;
                  return (
                    <button
                      key={moment.id}
                      type="button"
                      onClick={() => setSelectedMomentId(moment.id)}
                      className={`w-full text-left rounded-2xl border p-4 transition-all duration-200 ${
                        isActive
                          ? "border-[#ff2e93]/70 bg-[#ff2e93]/10 shadow-[0_0_25px_rgba(255,46,147,0.18)]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display font-bold text-white">
                          {moment.title}
                        </span>
                        <span className="font-mono text-xs text-[#00f0ff]">
                          Score {moment.intensityScore}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-3 font-mono text-[11px] text-white/55">
                        <span className="inline-flex items-center gap-1">
                          <Timer className="h-3 w-3" />
                          {moment.timestampRange}
                        </span>
                        <span>({moment.durationSec}s)</span>
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {moment.signalTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-white/5 border border-white/10 px-2 py-0.5 text-[10px] font-mono text-white/70"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Format & Caption Controls */}
            <div className="vice-glass rounded-3xl border border-white/10 p-5 space-y-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-white/55 mb-3">
                  2. Export Aspect Ratio
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAspectRatio("9:16")}
                    className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold transition-all ${
                      aspectRatio === "9:16"
                        ? "border-[#00f0ff] bg-[#00f0ff]/15 text-white shadow-[0_0_20px_rgba(0,240,255,0.2)]"
                        : "border-white/10 bg-white/[0.03] text-white/65 hover:text-white"
                    }`}
                  >
                    <Smartphone className="h-4 w-4 text-[#00f0ff]" />
                    9:16 Vertical
                  </button>
                  <button
                    type="button"
                    onClick={() => setAspectRatio("16:9")}
                    className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold transition-all ${
                      aspectRatio === "16:9"
                        ? "border-[#ff2e93] bg-[#ff2e93]/15 text-white shadow-[0_0_20px_rgba(255,46,147,0.2)]"
                        : "border-white/10 bg-white/[0.03] text-white/65 hover:text-white"
                    }`}
                  >
                    <Monitor className="h-4 w-4 text-[#ff2e93]" />
                    16:9 Widescreen
                  </button>
                </div>

                {aspectRatio === "9:16" && (
                  <button
                    type="button"
                    onClick={() => setFacecamSplit((prev) => !prev)}
                    className="mt-3 w-full flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-xs text-white/80 hover:border-white/25 transition-colors"
                  >
                    <span>Streamer Facecam Split Layout</span>
                    <span
                      className={`font-mono uppercase px-2 py-0.5 rounded-md ${
                        facecamSplit
                          ? "bg-[#00f0ff]/20 text-[#00f0ff]"
                          : "bg-white/10 text-white/50"
                      }`}
                    >
                      {facecamSplit ? "ON" : "OFF"}
                    </span>
                  </button>
                )}
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-white/55 mb-3 flex items-center gap-1.5">
                  <Subtitles className="h-3.5 w-3.5 text-[#ff85c0]" />
                  3. Animated Caption Style
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(CAPTION_STYLES) as CaptionStyleId[]).map(
                    (id) => {
                      const style = CAPTION_STYLES[id];
                      const active = captionStyle === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setCaptionStyle(id)}
                          className={`rounded-xl border px-2.5 py-2.5 text-xs font-semibold transition-all ${
                            active
                              ? "border-white/50 bg-white/10 text-white"
                              : "border-white/10 bg-white/[0.02] text-white/60 hover:text-white"
                          }`}
                        >
                          {style.label}
                        </button>
                      );
                    }
                  )}
                </div>
                <p className="mt-2 text-xs text-white/50">
                  {activeCaption.description}
                </p>
              </div>
            </div>
          </div>

          {/* Stage Preview Monitor */}
          <div className="lg:col-span-7">
            <div className="vice-glass vice-border-glow rounded-3xl border border-white/15 p-6 sm:p-8 flex flex-col items-center justify-center min-h-[540px] relative overflow-hidden">
              <div className="w-full flex items-center justify-between text-xs font-mono text-white/55 mb-6">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#ff2e93]" />
                  {activeMoment.title}
                </span>
                <span>
                  {aspectRatio} &bull; {activeCaption.label}
                </span>
              </div>

              {/* Animated Aspect Container */}
              <motion.div
                layout
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`relative rounded-2xl overflow-hidden border border-white/20 bg-gradient-to-b from-[#1a0b2e] via-[#0b091a] to-[#051422] shadow-[0_25px_70px_rgba(0,0,0,0.85)] flex flex-col justify-between ${
                  aspectRatio === "9:16"
                    ? "w-[260px] sm:w-[290px] aspect-[9/16]"
                    : "w-full max-w-[560px] aspect-video"
                }`}
              >
                {/* Optional Facecam Split Region in 9:16 */}
                {aspectRatio === "9:16" && facecamSplit && (
                  <div className="h-[34%] w-full border-b border-white/15 bg-gradient-to-br from-[#23123d] to-[#0e0a1b] p-3 flex flex-col justify-between relative">
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-black/60 px-2 py-0.5 font-mono text-[9px] uppercase text-[#00f0ff]">
                        Creator Cam Crop
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#ff2e93] animate-pulse" />
                    </div>
                    <div className="mx-auto my-auto flex flex-col items-center">
                      <div className="h-10 w-10 rounded-full border border-[#00f0ff]/40 bg-white/5 flex items-center justify-center font-mono text-[10px] text-white/60">
                        CAM
                      </div>
                    </div>
                  </div>
                )}

                {/* Main Gameplay Zone */}
                <div className="relative flex-1 p-4 flex flex-col justify-between overflow-hidden">
                  {/* Stylized Vice Neon Horizon Artwork */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,46,147,0.22),transparent_60%),radial-gradient(circle_at_80%_75%,rgba(0,240,255,0.18),transparent_55%)]" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 vice-grid opacity-30 [mask-image:linear-gradient(to_top,black,transparent)]" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="rounded-md bg-black/60 border border-white/15 px-2 py-0.5 font-mono text-[10px] text-white/80">
                      {activeMoment.durationSec}s CLIP
                    </span>
                    <span className="rounded-md bg-black/60 border border-[#ff2e93]/40 px-2 py-0.5 font-mono text-[10px] text-[#ff85c0]">
                      HYPE {activeMoment.intensityScore}%
                    </span>
                  </div>

                  {/* Animated Caption Block */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeMoment.id}-${captionStyle}-${aspectRatio}`}
                      initial={{ opacity: 0, y: 12, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="relative z-10 my-auto text-center px-2"
                    >
                      <div className="inline-block rounded-xl bg-black/55 backdrop-blur-md border border-white/10 px-3.5 py-2.5">
                        {activeMoment.sampleCaptionLines.map((line, i) => (
                          <p
                            key={line}
                            className={`font-display font-extrabold uppercase tracking-wide leading-tight ${
                              aspectRatio === "9:16"
                                ? "text-base sm:text-lg"
                                : "text-xl sm:text-2xl"
                            } ${
                              i === 1
                                ? activeCaption.highlightClass
                                : activeCaption.baseClass
                            }`}
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Trim Bar Preview */}
                  <div className="relative z-10 flex items-center gap-2 rounded-lg bg-black/65 border border-white/10 px-2.5 py-1.5">
                    <span className="font-mono text-[9px] text-white/60">
                      TRIM
                    </span>
                    <div className="flex-1 h-1.5 rounded-full bg-white/15 overflow-hidden">
                      <div
                        className={`h-full w-3/4 rounded-full bg-gradient-to-r ${activeCaption.badgeGlow}`}
                      />
                    </div>
                    <span className="font-mono text-[9px] text-[#00f0ff]">
                      {activeMoment.timestampRange}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
