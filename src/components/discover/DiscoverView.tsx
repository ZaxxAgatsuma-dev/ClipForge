"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  Eye,
  Filter,
  Flame,
  Info,
  LayoutDashboard,
  Search,
  Sparkles,
  UserCheck,
  Video,
  X,
} from "lucide-react";
import { EmptyState } from "@/components/shared/StateFeedback";
import {
  CAPTION_STYLES,
  DEMO_DISCOVER_CLIPS,
  DEMO_DISCOVER_CREATORS,
} from "@/lib/constants";
import type {
  ClipAspectRatio,
  DiscoverCategory,
  DiscoverClipItem,
  DiscoverCreator,
} from "@/types/clipforge";

const CATEGORIES: DiscoverCategory[] = [
  "All",
  "Heists",
  "Stunts",
  "Roleplay",
  "Chaos",
];

const ACCENT_BORDER: Record<DiscoverCreator["accent"], string> = {
  pink: "border-[#ff2e93]/65 bg-[#ff2e93]/10 shadow-[0_0_22px_rgba(255,46,147,0.18)]",
  cyan: "border-[#00f0ff]/65 bg-[#00f0ff]/10 shadow-[0_0_22px_rgba(0,240,255,0.18)]",
  purple: "border-[#a855f7]/65 bg-[#a855f7]/10 shadow-[0_0_22px_rgba(168,85,247,0.18)]",
};

const ACCENT_TAG: Record<DiscoverCreator["accent"], string> = {
  pink: "text-[#ff85c0] border-[#ff2e93]/40 bg-[#ff2e93]/10",
  cyan: "text-[#00f0ff] border-[#00f0ff]/40 bg-[#00f0ff]/10",
  purple: "text-[#c084fc] border-[#a855f7]/40 bg-[#a855f7]/10",
};

function CreatorCard({
  creator,
  isActive,
  onToggle,
}: {
  creator: DiscoverCreator;
  isActive: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`text-left vice-glass rounded-2xl border p-5 transition-all duration-200 w-full ${
        isActive
          ? ACCENT_BORDER[creator.accent]
          : "border-white/10 hover:border-white/25"
      }`}
    >
      {/* Avatar ring */}
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 font-display text-sm font-extrabold text-white ${
            isActive ? "border-current" : "border-white/20 bg-white/5"
          }`}
          style={
            isActive
              ? {
                  background:
                    creator.accent === "pink"
                      ? "rgba(255,46,147,0.2)"
                      : creator.accent === "cyan"
                        ? "rgba(0,240,255,0.2)"
                        : "rgba(168,85,247,0.2)",
                }
              : {}
          }
        >
          {creator.handle.slice(1, 3).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="font-display text-base font-bold text-white truncate">
            {creator.displayName}
          </p>
          <p
            className={`font-mono text-xs ${
              isActive
                ? creator.accent === "pink"
                  ? "text-[#ff85c0]"
                  : creator.accent === "cyan"
                    ? "text-[#00f0ff]"
                    : "text-[#c084fc]"
                : "text-white/55"
            }`}
          >
            {creator.handle}
          </p>
        </div>
      </div>

      <div className="mt-3.5 flex items-center justify-between">
        <span
          className={`rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase ${ACCENT_TAG[creator.accent]}`}
        >
          {creator.specialty}
        </span>
        <div className="text-right font-mono text-[11px] text-white/55">
          <span className="block">{creator.followersLabel}</span>
          <span className="block text-white/40">
            {creator.clipsCount} sample clips
          </span>
        </div>
      </div>

      {/* Inline expand when active */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3 pt-3 border-t border-white/10 text-xs text-white/65 leading-relaxed">
              Specialises in{" "}
              <strong className="text-white">{creator.specialty}</strong> GTA VI
              content. Click to filter the clip feed by this creator&apos;s
              demonstration showcase entries. Clear filter with the X above.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}

export function DiscoverView() {
  const [selectedCategory, setSelectedCategory] =
    useState<DiscoverCategory>("All");
  const [selectedAspect, setSelectedAspect] = useState<"ALL" | ClipAspectRatio>(
    "ALL"
  );
  const [selectedCreatorHandle, setSelectedCreatorHandle] = useState<
    string | null
  >(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeClip, setActiveClip] = useState<DiscoverClipItem | null>(null);

  const hasActiveFilters =
    selectedCategory !== "All" ||
    selectedAspect !== "ALL" ||
    !!selectedCreatorHandle ||
    searchQuery.trim().length > 0;

  function clearAllFilters() {
    setSelectedCategory("All");
    setSelectedAspect("ALL");
    setSelectedCreatorHandle(null);
    setSearchQuery("");
  }

  const filteredClips = useMemo(
    () =>
      DEMO_DISCOVER_CLIPS.filter((clip) => {
        const matchesCategory =
          selectedCategory === "All" || clip.category === selectedCategory;
        const matchesAspect =
          selectedAspect === "ALL" || clip.aspectRatio === selectedAspect;
        const matchesCreator =
          !selectedCreatorHandle ||
          clip.creatorHandle === selectedCreatorHandle;
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !q ||
          clip.title.toLowerCase().includes(q) ||
          clip.creatorHandle.toLowerCase().includes(q) ||
          clip.category.toLowerCase().includes(q);
        return matchesCategory && matchesAspect && matchesCreator && matchesSearch;
      }),
    [selectedCategory, selectedAspect, selectedCreatorHandle, searchQuery]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-24 space-y-10">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#00f0ff]">
            <Compass className="h-3.5 w-3.5" />
            Discover Hub // GTA VI Showcase
          </span>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Featured Clips &amp;{" "}
            <span className="bg-gradient-to-r from-[#ff2e93] via-[#a855f7] to-[#00f0ff] bg-clip-text text-transparent">
              Vice Creators.
            </span>
          </h1>
          <p className="mt-3 text-base text-white/70 leading-relaxed">
            Explore how 9:16 and 16:9 highlight cuts look across heists, stunts,
            roleplay, and chaos sessions — plus meet the demonstrationcreators.
          </p>
        </div>

        {/* Studio Quick-Access CTAs */}
        <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:border-[#00f0ff]/60 hover:bg-[#00f0ff]/10 transition-all"
          >
            <LayoutDashboard className="h-4 w-4 text-[#00f0ff]" />
            Dashboard
          </Link>
          <Link
            href="/studio"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff2e93] to-[#7c3aed] px-4 py-2.5 text-sm font-bold text-white shadow-[0_0_22px_rgba(255,46,147,0.4)] hover:brightness-110 transition-all"
          >
            <Video className="h-4 w-4" />
            Clip Your Own
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </motion.div>

      {/* Demo Content Notice */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="rounded-2xl border border-[#00f0ff]/35 bg-[#00f0ff]/10 px-5 py-4 flex items-start gap-3"
      >
        <Info className="h-5 w-5 shrink-0 text-[#00f0ff] mt-0.5" />
        <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
          <strong className="text-white">Demonstration Content Notice:</strong>{" "}
          All creators, view counts, and clips are demonstration showcase entries
          for Phase 2 UI testing. Live creator feeds will populate once user
          accounts and authorized creator publishing are built.
        </p>
      </motion.div>

      {/* Featured Creators Row */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-[#ff2e93]" />
            Featured Creators
            <span className="ml-1 rounded-full border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] uppercase text-white/50">
              Demo
            </span>
          </h2>
          {selectedCreatorHandle && (
            <button
              type="button"
              onClick={() => setSelectedCreatorHandle(null)}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#00f0ff] hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              Clear creator filter
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {DEMO_DISCOVER_CREATORS.map((creator) => (
            <motion.div
              key={creator.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 * DEMO_DISCOVER_CREATORS.indexOf(creator) }}
            >
              <CreatorCard
                creator={creator}
                isActive={selectedCreatorHandle === creator.handle}
                onToggle={() =>
                  setSelectedCreatorHandle((prev) =>
                    prev === creator.handle ? null : creator.handle
                  )
                }
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Clip Feed + Filters */}
      <section className="vice-glass rounded-3xl border border-white/10 p-6 space-y-5">
        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                  selectedCategory === category
                    ? "border-[#ff2e93] bg-[#ff2e93]/15 text-white shadow-[0_0_14px_rgba(255,46,147,0.2)]"
                    : "border-white/10 bg-white/[0.03] text-white/65 hover:text-white hover:border-white/25"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search + Aspect Toggles */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-white/45" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title or @handle..."
                className="rounded-xl border border-white/15 bg-black/50 pl-9 pr-3.5 py-2 text-xs text-white placeholder:text-white/35 focus:border-[#00f0ff] focus:outline-none w-48"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              {(["ALL", "9:16", "16:9"] as const).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => setSelectedAspect(ratio)}
                  className={`rounded-xl border px-3 py-2 font-mono text-[11px] transition-all ${
                    selectedAspect === ratio
                      ? "border-[#00f0ff] bg-[#00f0ff]/15 text-white"
                      : "border-white/10 bg-white/[0.03] text-white/60 hover:text-white"
                  }`}
                >
                  {ratio === "ALL" ? "All" : ratio}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active Filter Summary Bar */}
        {hasActiveFilters && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center gap-2"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white/55">
              <Filter className="h-3.5 w-3.5" />
              Filtering:
            </span>
            {selectedCategory !== "All" && (
              <span className="rounded-lg border border-[#ff2e93]/40 bg-[#ff2e93]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#ff85c0]">
                {selectedCategory}
              </span>
            )}
            {selectedAspect !== "ALL" && (
              <span className="rounded-lg border border-[#00f0ff]/40 bg-[#00f0ff]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#00f0ff]">
                {selectedAspect}
              </span>
            )}
            {selectedCreatorHandle && (
              <span className="rounded-lg border border-[#a855f7]/40 bg-[#a855f7]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#c084fc]">
                {selectedCreatorHandle}
              </span>
            )}
            {searchQuery.trim() && (
              <span className="rounded-lg border border-white/20 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-white/65">
                &ldquo;{searchQuery.trim()}&rdquo;
              </span>
            )}
            <button
              type="button"
              onClick={clearAllFilters}
              className="ml-1 font-mono text-[11px] text-white/50 hover:text-white underline"
            >
              Clear all
            </button>
            <span className="ml-auto font-mono text-[11px] text-white/40">
              {filteredClips.length} of {DEMO_DISCOVER_CLIPS.length} clips
            </span>
          </motion.div>
        )}

        {/* Clip Count (no active filters) */}
        {!hasActiveFilters && (
          <p className="font-mono text-[11px] text-white/40">
            Showing all {DEMO_DISCOVER_CLIPS.length} demonstration clips
          </p>
        )}

        {/* Clip Grid */}
        {filteredClips.length === 0 ? (
          <EmptyState
            title="No demonstration clips match your filters"
            description={
              selectedCreatorHandle
                ? `${selectedCreatorHandle} has no demonstration clips in this combination of filters. Try clearing the creator or category filter.`
                : "Adjust the category, aspect ratio, or search query to see matching sample clips."
            }
            action={
              <button
                type="button"
                onClick={clearAllFilters}
                className="rounded-xl border border-[#00f0ff]/50 bg-[#00f0ff]/10 px-5 py-2.5 text-xs font-bold text-white"
              >
                Reset All Discover Filters
              </button>
            }
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredClips.map((clip, idx) => {
              const captionTheme = CAPTION_STYLES[clip.captionStyle];
              return (
                <motion.article
                  key={clip.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.42, delay: idx * 0.07 }}
                  className="rounded-2xl border border-white/10 bg-black/45 p-5 flex flex-col justify-between hover:border-white/25 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] uppercase text-[#00f0ff]">
                        Demo &bull; {clip.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-[#ff85c0]">
                        <Flame className="h-3.5 w-3.5" />
                        Hype {clip.hypeScore}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold text-white leading-snug">
                      {clip.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-white/55">
                      {clip.creatorHandle} &bull; {clip.aspectRatio} &bull;{" "}
                      {clip.durationSec}s &bull; {clip.viewsLabel}
                    </p>

                    {/* Caption Preview Card */}
                    <div className="mt-4 rounded-xl border border-white/10 bg-gradient-to-br from-[#1b0b2d] via-[#090915] to-[#051422] p-4 text-center relative overflow-hidden">
                      <div className="pointer-events-none absolute inset-0 vice-grid opacity-15" />
                      <div className="relative z-10">
                        {clip.sampleCaptionLines.map((line, i) => (
                          <p
                            key={line}
                            className={`font-display text-sm font-extrabold uppercase leading-tight ${
                              i === 1
                                ? captionTheme.highlightClass
                                : captionTheme.baseClass
                            }`}
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase text-white/35">
                      Sample Showcase Clip
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveClip(clip)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#00f0ff]/60 transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#00f0ff]" />
                      Inspect Preview
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </section>

      {/* Clip Preview Modal */}
      <AnimatePresence>
        {activeClip && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveClip(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="vice-glass vice-border-glow w-full max-w-lg rounded-3xl border border-white/20 p-6"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#00f0ff]">
                    Demonstration Clip Preview
                  </span>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-white leading-tight">
                    {activeClip.title}
                  </h3>
                  <p className="text-xs font-mono text-white/55 mt-0.5">
                    {activeClip.creatorHandle} &bull; {activeClip.category}{" "}
                    &bull; {activeClip.aspectRatio} &bull; {activeClip.durationSec}s
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveClip(null)}
                  aria-label="Close preview modal"
                  className="rounded-xl border border-white/15 bg-white/5 p-2 text-white/70 hover:text-white shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Clip Format Preview */}
              <div className="mt-5 flex justify-center">
                <div
                  className={`rounded-2xl border border-white/20 bg-gradient-to-b from-[#1a0b2e] via-[#0a0a16] to-[#051422] p-5 flex flex-col justify-between relative overflow-hidden ${
                    activeClip.aspectRatio === "9:16"
                      ? "w-[200px] aspect-[9/16]"
                      : "w-full aspect-video"
                  }`}
                >
                  <div className="pointer-events-none absolute inset-0 vice-grid opacity-20" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />

                  <span className="relative z-10 self-start rounded bg-black/60 px-2 py-0.5 font-mono text-[9px] text-[#ff85c0]">
                    {activeClip.category.toUpperCase()} &bull;{" "}
                    {activeClip.aspectRatio}
                  </span>

                  <div className="relative z-10 my-auto text-center">
                    {activeClip.sampleCaptionLines.map((line, i) => (
                      <p
                        key={line}
                        className={`font-display text-base font-extrabold uppercase leading-tight ${
                          i === 1
                            ? CAPTION_STYLES[activeClip.captionStyle]
                                .highlightClass
                            : CAPTION_STYLES[activeClip.captionStyle].baseClass
                        }`}
                      >
                        {line}
                      </p>
                    ))}
                  </div>

                  <span className="relative z-10 font-mono text-[9px] text-white/55 text-center">
                    Demo Preview &bull; {activeClip.durationSec}s &bull;{" "}
                    {activeClip.viewsLabel}
                  </span>
                </div>
              </div>

              {/* Clip Metadata */}
              <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-xl border border-white/10 bg-black/40 p-2.5">
                  <p className="font-mono text-[10px] uppercase text-white/45">
                    Hype Score
                  </p>
                  <p className="font-display font-bold text-[#ff85c0]">
                    {activeClip.hypeScore}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/40 p-2.5">
                  <p className="font-mono text-[10px] uppercase text-white/45">
                    Format
                  </p>
                  <p className="font-display font-bold text-white">
                    {activeClip.aspectRatio}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/40 p-2.5">
                  <p className="font-mono text-[10px] uppercase text-white/45">
                    Duration
                  </p>
                  <p className="font-display font-bold text-white">
                    {activeClip.durationSec}s
                  </p>
                </div>
              </div>

              {/* CTA Footer */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Link
                  href="/studio"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff2e93] to-[#7c3aed] py-3 text-xs font-bold text-white hover:brightness-110 transition-all"
                  onClick={() => setActiveClip(null)}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Try With Your Footage
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveClip(null)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-3 text-xs font-semibold text-white/80 hover:text-white hover:border-white/30 transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
