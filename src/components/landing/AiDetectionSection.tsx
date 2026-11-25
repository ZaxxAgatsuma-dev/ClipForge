"use client";

import { motion } from "framer-motion";
import { Activity, AudioWaveform, Eye, MessageSquareQuote } from "lucide-react";

const SIGNAL_CARDS = [
  {
    icon: AudioWaveform,
    tag: "Signal 01 // Audio Energy",
    title: "Explosions, Sirens & Vocal Spikes",
    description:
      "Detects sudden decibel jumps, laughter bursts, and combat chaos peaks across gameplay and mic tracks.",
    accentColor: "#ff2e93",
  },
  {
    icon: MessageSquareQuote,
    tag: "Signal 02 // Speech Context",
    title: "Word-Level Transcripts & Hooks",
    description:
      "Planned Whisper-based speech analysis spots punchlines, squad callouts, and high-emotion dialogue for instant captions.",
    accentColor: "#00f0ff",
  },
  {
    icon: Eye,
    tag: "Signal 03 // Visual Motion",
    title: "Scene Cuts & High-Speed Action",
    description:
      "Samples frame transitions and motion density to catch vehicle stunts, chases, and intense firefight moments.",
    accentColor: "#a855f7",
  },
];

export function AiDetectionSection() {
  return (
    <section
      id="ai-detection"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12 items-center">
        {/* Left: Multi-Signal Architecture Visual */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-6 order-2 lg:order-1"
        >
          <div className="vice-glass vice-border-glow rounded-3xl border border-white/15 p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <Activity className="h-4 w-4 text-[#00f0ff]" />
                <span className="font-mono text-xs uppercase tracking-widest text-white/80">
                  Multi-Signal Fusion Map
                </span>
              </div>
              <span className="rounded-full border border-[#a855f7]/40 bg-[#a855f7]/15 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#d8b4fe]">
                Backend Blueprint
              </span>
            </div>

            {/* Simulated Track Lanes (Pure Visual Illustration) */}
            <div className="mt-6 space-y-5">
              {/* Lane 1: Audio */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="text-[#ff85c0]">AUDIO PEAK TRACK</span>
                  <span className="text-white/50">Siren + Mic Spike @ 01:14:22</span>
                </div>
                <div className="h-10 rounded-xl bg-black/45 border border-white/10 px-3 flex items-center gap-1">
                  {[22, 34, 18, 40, 88, 96, 74, 30, 26, 45, 92, 80, 28, 36, 52, 95, 70, 32, 24, 48].map(
                    (val, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ scaleY: 0.4 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.03, duration: 0.4 }}
                        style={{ height: `${val}%` }}
                        className={`flex-1 rounded-full origin-bottom ${
                          val > 80 ? "bg-[#ff2e93]" : "bg-white/25"
                        }`}
                      />
                    )
                  )}
                </div>
              </div>

              {/* Lane 2: Speech */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="text-[#00f0ff]">SPEECH TRANSCRIPT LANE</span>
                  <span className="text-white/50">Word-Synced Hooks</span>
                </div>
                <div className="rounded-xl bg-black/45 border border-white/10 p-3 flex flex-wrap gap-2">
                  {[
                    { text: '"NO WAY"', hot: true },
                    { text: '"WE CLEARED"', hot: false },
                    { text: '"THAT BRIDGE"', hot: true },
                    { text: '"ON THREE RIMS"', hot: true },
                    { text: '"CLIP THAT!"', hot: true },
                  ].map((token) => (
                    <span
                      key={token.text}
                      className={`rounded-lg px-2.5 py-1 font-mono text-xs ${
                        token.hot
                          ? "bg-[#00f0ff]/15 border border-[#00f0ff]/40 text-[#00f0ff]"
                          : "bg-white/5 border border-white/10 text-white/60"
                      }`}
                    >
                      {token.text}
                    </span>
                  ))}
                </div>
              </div>

              {/* Lane 3: Motion Score */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="text-[#c084fc]">COMBINED HIGHLIGHT SCORE</span>
                  <span className="text-[#00f0ff] font-bold">98 / 100</span>
                </div>
                <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden p-0.5">
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: "92%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-[#00f0ff] via-[#ff2e93] to-[#a855f7]"
                  />
                </div>
              </div>
            </div>

            <p className="mt-6 text-xs text-white/50 border-t border-white/10 pt-4 leading-relaxed">
              *Visual representation of the planned Python + FFmpeg detection
              engine. Live video analysis will be wired in upcoming phases.
            </p>
          </div>
        </motion.div>

        {/* Right: Narrative & Signal Cards */}
        <div className="lg:col-span-6 order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#ff2e93]">
              02 // AI Highlight Detection
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Smart Detection That{" "}
              <span className="bg-gradient-to-r from-[#00f0ff] to-[#a855f7] bg-clip-text text-transparent">
                Feels the Hype.
              </span>
            </h2>
            <p className="mt-4 text-white/70 text-base sm:text-lg leading-relaxed">
              Instead of random cuts, ClipForge is architected to cross-check
              audio, voice reactions, and visual chaos so only real highlights
              rise to the top.
            </p>
          </motion.div>

          <div className="mt-8 space-y-4">
            {SIGNAL_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.tag}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="vice-glass rounded-2xl border border-white/10 p-5 flex items-start gap-4 hover:border-white/25 transition-colors"
                >
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-black/50"
                    style={{ boxShadow: `0 0 20px ${card.accentColor}30` }}
                  >
                    <Icon
                      className="h-5 w-5"
                      style={{ color: card.accentColor }}
                    />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                      {card.tag}
                    </span>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-sm text-white/65 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
