"use client";

import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Download,
  Eye,
  Info,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { StudioLayout } from "@/components/studio/StudioLayout";
import {
  EmptyState,
  ErrorState,
  LoadingState,
  SuccessState,
} from "@/components/shared/StateFeedback";
import {
  CAPTION_STYLES,
  DEMO_MY_CLIPS,
  INITIAL_SHELL_QUOTA,
} from "@/lib/constants";
import {
  loadDemoQuotaSummary,
  recordDemoSuccessfulDownload,
  resetDemoQuotaPreview,
  subscribeClipForgeStorage,
} from "@/lib/api/client";
import type {
  AsyncUiStatus,
  CaptionStyleId,
  ClipAspectRatio,
  DemoClipItem,
} from "@/types/clipforge";

const emptySubscribe = () => () => {};

export function MyClipsView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [aspectFilter, setAspectFilter] = useState<"ALL" | ClipAspectRatio>(
    "ALL"
  );
  const [selectedClip, setSelectedClip] = useState<DemoClipItem | null>(null);
  const [previewAspect, setPreviewAspect] = useState<ClipAspectRatio>("9:16");
  const [previewCaption, setPreviewCaption] =
    useState<CaptionStyleId>("vice-neon");
  const [trimStart, setTrimStart] = useState(2);
  const [trimEnd, setTrimEnd] = useState(32);

  const [downloadStatus, setDownloadStatus] = useState<AsyncUiStatus>("idle");
  const [downloadFeedback, setDownloadFeedback] = useState("");

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const quotaJson = useSyncExternalStore(
    subscribeClipForgeStorage,
    () => JSON.stringify(loadDemoQuotaSummary()),
    () => JSON.stringify(INITIAL_SHELL_QUOTA)
  );
  const quota = isClient
    ? (JSON.parse(quotaJson) as typeof INITIAL_SHELL_QUOTA)
    : INITIAL_SHELL_QUOTA;

  const filteredClips = DEMO_MY_CLIPS.filter((clip) => {
    const matchesSearch =
      clip.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      clip.tags.some((t) =>
        t.toLowerCase().includes(searchQuery.trim().toLowerCase())
      );
    const matchesAspect =
      aspectFilter === "ALL" || clip.aspectRatio === aspectFilter;
    return matchesSearch && matchesAspect;
  });

  function openClipPreview(clip: DemoClipItem) {
    setSelectedClip(clip);
    setPreviewAspect(clip.aspectRatio);
    setPreviewCaption(clip.captionStyle);
    setTrimStart(clip.trimStartSec);
    setTrimEnd(clip.trimEndSec);
    setDownloadStatus("idle");
    setDownloadFeedback("");
  }

  function handlePreviewDownload(clip: DemoClipItem) {
    if (quota.remainingDownloads <= 0) {
      setDownloadStatus("error");
      setDownloadFeedback(
        "UI Preview Quota Reached: 0 of 3 Free successful downloads remaining this calendar month. Reset the UI preview quota or wait for paid tiers in a future billing phase."
      );
      return;
    }

    setDownloadStatus("loading");
    setDownloadFeedback("");

    window.setTimeout(() => {
      const updated = recordDemoSuccessfulDownload();
      setDownloadStatus("success");
      setDownloadFeedback(
        `Demo UI download simulated for "${clip.title}" (${previewAspect}, ${CAPTION_STYLES[previewCaption].label}). Remaining UI preview quota: ${updated.remainingDownloads} / ${updated.monthlyDownloadLimit}. Real MP4 rendering will run on Python + FFmpeg in later phases.`
      );
    }, 380);
  }

  function handleResetQuota() {
    resetDemoQuotaPreview();
    setDownloadStatus("idle");
    setDownloadFeedback("");
  }

  const activeCaptionStyle = CAPTION_STYLES[previewCaption];

  return (
    <StudioLayout pageTitle="My Clips" pageBadge="Demo Library">
      <div className="space-y-6">
        {/* Honest Demonstration & Quota Notice */}
        <div className="rounded-2xl border border-[#ff2e93]/35 bg-[#ff2e93]/10 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 shrink-0 text-[#ff85c0] mt-0.5" />
            <div className="text-xs sm:text-sm text-white/85 leading-relaxed">
              <strong className="text-white">
                Demonstration Clips &amp; UI Quota Preview:
              </strong>{" "}
              The clips below are demonstration items. Downloading here tests
              the{" "}
              <span className="text-[#00f0ff] font-semibold">
                3 successful downloads / calendar month
              </span>{" "}
              UI preview only—secure server-side enforcement and FFmpeg MP4
              rendering will be added with the backend.
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetQuota}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-black/40 px-3.5 py-2 text-xs font-mono text-white/80 hover:text-white hover:border-[#00f0ff]/60 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#00f0ff]" />
            Reset Preview Quota ({quota.remainingDownloads}/3)
          </button>
        </div>

        {/* Feedback Area */}
        {downloadStatus === "loading" && (
          <LoadingState
            title="Simulating UI download quota check..."
            description="No FFmpeg render server is connected in Phase 2."
          />
        )}
        {downloadStatus === "error" && (
          <ErrorState
            title="Monthly Free Quota Limit (UI Preview)"
            message={downloadFeedback}
            onDismiss={() => setDownloadStatus("idle")}
          />
        )}
        {downloadStatus === "success" && (
          <SuccessState
            title="UI Quota Decremented (Demo Preview)"
            badge="Not Real MP4"
            message={downloadFeedback}
            onDismiss={() => setDownloadStatus("idle")}
          />
        )}

        {/* Search & Filter Toolbar */}
        <section className="vice-glass rounded-3xl border border-white/10 p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/45" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search demonstration clips or tags..."
                className="w-full rounded-xl border border-white/15 bg-black/50 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#00f0ff] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              {(["ALL", "9:16", "16:9"] as const).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => setAspectFilter(ratio)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-mono uppercase transition-all ${
                    aspectFilter === ratio
                      ? "border-[#00f0ff] bg-[#00f0ff]/15 text-white"
                      : "border-white/10 bg-white/[0.03] text-white/60 hover:text-white"
                  }`}
                >
                  {ratio === "ALL" ? "All Formats" : ratio}
                </button>
              ))}
            </div>
          </div>

          {/* Clips Grid */}
          <div className="mt-6">
            {filteredClips.length === 0 ? (
              <EmptyState
                title="No demonstration clips match your filter"
                description="Try clearing your search text or switching back to All Formats."
                action={
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setAspectFilter("ALL");
                    }}
                    className="rounded-xl border border-[#00f0ff]/50 bg-[#00f0ff]/10 px-4 py-2 text-xs font-bold text-white"
                  >
                    Reset Filters
                  </button>
                }
              />
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {filteredClips.map((clip) => (
                  <article
                    key={clip.id}
                    className="rounded-2xl border border-white/10 bg-black/45 p-5 flex flex-col justify-between hover:border-white/25 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md border border-[#ff2e93]/40 bg-[#ff2e93]/10 px-2 py-0.5 font-mono text-[10px] uppercase text-[#ff85c0]">
                          Demonstration Content
                        </span>
                        <div className="flex items-center gap-2 font-mono text-[11px]">
                          <span className="rounded bg-white/10 px-2 py-0.5 text-white/80">
                            {clip.aspectRatio}
                          </span>
                          <span className="text-[#00f0ff]">
                            Hype {clip.hypeScore}
                          </span>
                        </div>
                      </div>

                      <h2 className="mt-3 font-display text-lg font-bold text-white">
                        {clip.title}
                      </h2>
                      <p className="mt-1 text-xs text-white/55">
                        {clip.sourceSession} &bull; {clip.durationSec}s
                      </p>

                      {/* Mini Visual Preview Card */}
                      <div className="mt-4 rounded-xl border border-white/10 bg-gradient-to-br from-[#190c2b] via-[#0a0a16] to-[#04131f] p-4 text-center">
                        <p className="font-display text-sm font-extrabold uppercase tracking-wide text-white">
                          &ldquo;{clip.sampleCaptionLines.join(" ")}&rdquo;
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-[#00f0ff]">
                          Preset: {CAPTION_STYLES[clip.captionStyle].label}
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {clip.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-white/65"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => openClipPreview(clip)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2.5 text-xs font-semibold text-white hover:border-[#00f0ff]/60 transition-colors"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#00f0ff]" />
                        Preview &amp; Trim
                      </button>

                      <button
                        type="button"
                        onClick={() => handlePreviewDownload(clip)}
                        disabled={quota.remainingDownloads <= 0}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#ff2e93] to-[#7c3aed] py-2.5 text-xs font-bold text-white hover:brightness-110 transition-all disabled:opacity-45 disabled:cursor-not-allowed"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download (Preview)
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Preview & Trim Modal */}
        <AnimatePresence>
          {selectedClip && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 16 }}
                className="vice-glass vice-border-glow w-full max-w-2xl rounded-3xl border border-white/20 p-6 max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#ff85c0]">
                      Demonstration Preview &bull; UI Trim Controls
                    </span>
                    <h3 className="mt-1 font-display text-xl font-extrabold text-white">
                      {selectedClip.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedClip(null)}
                    aria-label="Close preview modal"
                    className="rounded-xl border border-white/15 bg-white/5 p-2 text-white/70 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 grid gap-6 sm:grid-cols-2 items-center">
                  {/* Simulated Aspect Frame */}
                  <div className="flex justify-center">
                    <div
                      className={`rounded-2xl border border-white/20 bg-gradient-to-b from-[#1a0b2e] via-[#0a0a16] to-[#051422] p-4 flex flex-col justify-between ${
                        previewAspect === "9:16"
                          ? "w-[180px] aspect-[9/16]"
                          : "w-full aspect-video"
                      }`}
                    >
                      <span className="self-start rounded bg-black/60 px-2 py-0.5 font-mono text-[9px] text-[#00f0ff]">
                        {previewAspect} PREVIEW
                      </span>

                      <div className="my-auto text-center">
                        {selectedClip.sampleCaptionLines.map((line, i) => (
                          <p
                            key={line}
                            className={`font-display text-sm font-extrabold uppercase ${
                              i === 1
                                ? activeCaptionStyle.highlightClass
                                : activeCaptionStyle.baseClass
                            }`}
                          >
                            {line}
                          </p>
                        ))}
                      </div>

                      <span className="font-mono text-[9px] text-white/60 text-center">
                        Window: {trimStart}s – {trimEnd}s
                      </span>
                    </div>
                  </div>

                  {/* Trim & Caption Controls */}
                  <div className="space-y-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase text-white/60 mb-2">
                        Format Preview
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {(["9:16", "16:9"] as ClipAspectRatio[]).map((ratio) => (
                          <button
                            key={ratio}
                            type="button"
                            onClick={() => setPreviewAspect(ratio)}
                            className={`rounded-xl border py-2 text-xs font-bold ${
                              previewAspect === ratio
                                ? "border-[#00f0ff] bg-[#00f0ff]/15 text-white"
                                : "border-white/10 bg-white/5 text-white/60"
                            }`}
                          >
                            {ratio}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase text-white/60 mb-2">
                        Caption Style
                      </p>
                      <select
                        value={previewCaption}
                        onChange={(e) =>
                          setPreviewCaption(e.target.value as CaptionStyleId)
                        }
                        className="w-full rounded-xl border border-white/15 bg-[#090912] px-3 py-2 text-xs text-white"
                      >
                        {(Object.keys(CAPTION_STYLES) as CaptionStyleId[]).map(
                          (id) => (
                            <option key={id} value={id}>
                              {CAPTION_STYLES[id].label}
                            </option>
                          )
                        )}
                      </select>
                    </div>

                    <div className="space-y-2 rounded-xl border border-white/10 bg-black/40 p-3">
                      <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-white/60">
                        <SlidersHorizontal className="h-3.5 w-3.5 text-[#ff2e93]" />
                        Trim Window ({Math.max(1, trimEnd - trimStart)}s)
                      </div>
                      <label className="block text-[11px] text-white/65">
                        Start: {trimStart}s
                        <input
                          type="range"
                          min={0}
                          max={Math.max(0, trimEnd - 5)}
                          value={trimStart}
                          onChange={(e) => setTrimStart(Number(e.target.value))}
                          className="w-full accent-[#00f0ff]"
                        />
                      </label>
                      <label className="block text-[11px] text-white/65">
                        End: {trimEnd}s
                        <input
                          type="range"
                          min={trimStart + 5}
                          max={selectedClip.durationSec}
                          value={trimEnd}
                          onChange={(e) => setTrimEnd(Number(e.target.value))}
                          className="w-full accent-[#ff2e93]"
                        />
                      </label>
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePreviewDownload(selectedClip)}
                      disabled={quota.remainingDownloads <= 0}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff2e93] to-[#7c3aed] py-3 text-xs font-bold text-white disabled:opacity-45 disabled:cursor-not-allowed"
                    >
                      <Download className="h-4 w-4" />
                      Test Preview Download ({quota.remainingDownloads} left)
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </StudioLayout>
  );
}
