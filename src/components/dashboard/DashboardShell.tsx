"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  Compass,
  FolderOpen,
  Info,
  RefreshCw,
  Settings,
  ShieldCheck,
  Trash2,
  Video,
} from "lucide-react";
import { StudioLayout } from "@/components/studio/StudioLayout";
import {
  EmptyState,
  LoadingState,
  SuccessState,
} from "@/components/shared/StateFeedback";
import { DEMO_MY_CLIPS, INITIAL_SHELL_QUOTA } from "@/lib/constants";
import {
  clearSubmissionDrafts,
  loadDemoQuotaSummary,
  loadSubmissionDrafts,
  subscribeClipForgeStorage,
} from "@/lib/api/client";
import type { StudioSubmissionDraft } from "@/types/clipforge";

const emptySubscribe = () => () => {};

function formatFileSize(bytes?: number): string {
  if (!bytes) return "";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function DashboardShell() {
  const [refreshing, setRefreshing] = useState(false);
  const [clearedMessage, setClearedMessage] = useState(false);

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const draftsJson = useSyncExternalStore(
    subscribeClipForgeStorage,
    () => JSON.stringify(loadSubmissionDrafts()),
    () => "[]"
  );
  const drafts: StudioSubmissionDraft[] = isClient
    ? (JSON.parse(draftsJson) as StudioSubmissionDraft[])
    : [];

  const quotaJson = useSyncExternalStore(
    subscribeClipForgeStorage,
    () => JSON.stringify(loadDemoQuotaSummary()),
    () => JSON.stringify(INITIAL_SHELL_QUOTA)
  );
  const quota = isClient
    ? (JSON.parse(quotaJson) as typeof INITIAL_SHELL_QUOTA)
    : INITIAL_SHELL_QUOTA;

  function handleRefreshStatus() {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
    }, 400);
  }

  function handleClearDrafts() {
    clearSubmissionDrafts();
    setClearedMessage(true);
  }

  return (
    <StudioLayout pageTitle="Dashboard" pageBadge="Workspace">
      <div className="space-y-6">
        {/* Honest Phase 2 Notice */}
        <div className="rounded-2xl border border-[#00f0ff]/30 bg-[#00f0ff]/10 px-5 py-3.5 flex items-start gap-3">
          <Info className="h-5 w-5 shrink-0 text-[#00f0ff] mt-0.5" />
          <div className="text-xs sm:text-sm text-white/85 leading-relaxed">
            <strong className="text-white">Phase 2 Studio Workspace:</strong>{" "}
            Navigation, local file validation, browser video previews, and UI
            preference persistence are live. Python + FFmpeg AI highlight
            processing, real authentication, and server-side quota enforcement
            will arrive in upcoming backend phases.
          </div>
        </div>

        {/* Overview Metrics */}
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="vice-glass rounded-2xl border border-white/10 p-5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
              Monthly Free Downloads (UI Preview)
            </p>
            <p className="mt-2 font-display text-3xl font-extrabold text-white">
              {quota.remainingDownloads}{" "}
              <span className="text-base font-normal text-white/45">
                / {quota.monthlyDownloadLimit} left
              </span>
            </p>
            <p className="mt-1.5 text-xs text-[#00f0ff]">
              3 successful downloads / calendar month
            </p>
          </div>

          <div className="vice-glass rounded-2xl border border-white/10 p-5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
              Local Studio Drafts
            </p>
            <p className="mt-2 font-display text-3xl font-extrabold text-white">
              {drafts.length}
            </p>
            <p className="mt-1.5 text-xs text-white/60">
              Validated recordings &amp; permitted VOD URLs
            </p>
          </div>

          <div className="vice-glass rounded-2xl border border-white/10 p-5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
              Sample Preview Clips
            </p>
            <p className="mt-2 font-display text-3xl font-extrabold text-[#ff85c0]">
              {DEMO_MY_CLIPS.length}
            </p>
            <p className="mt-1.5 text-xs text-white/60">
              Demonstration library items in My Clips
            </p>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="vice-glass rounded-3xl border border-white/10 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff85c0]">
                Command Center
              </span>
              <h1 className="mt-1 font-display text-2xl font-extrabold text-white">
                Where do you want to start?
              </h1>
            </div>
            <button
              type="button"
              onClick={handleRefreshStatus}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white/80 hover:border-white/30 hover:text-white transition-colors"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin text-[#00f0ff]" : ""}`}
              />
              Refresh Workspace
            </button>
          </div>

          {refreshing && (
            <div className="mt-4">
              <LoadingState
                title="Refreshing local studio state..."
                description="Checking locally saved drafts and UI quota preview."
              />
            </div>
          )}

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Link
              href="/studio"
              className="group rounded-2xl border border-[#ff2e93]/35 bg-gradient-to-br from-[#ff2e93]/12 to-transparent p-5 hover:border-[#ff2e93]/70 transition-all"
            >
              <div className="flex items-center justify-between">
                <Video className="h-5 w-5 text-[#ff2e93]" />
                <ArrowRight className="h-4 w-4 text-white/50 group-hover:translate-x-1 group-hover:text-white transition-all" />
              </div>
              <h2 className="mt-3 font-display text-lg font-bold text-white">
                Open Clip Studio
              </h2>
              <p className="mt-1 text-xs text-white/65 leading-relaxed">
                Validate authorized local gameplay files with browser video
                preview or submit permitted VOD URLs.
              </p>
            </Link>

            <Link
              href="/clips"
              className="group rounded-2xl border border-[#00f0ff]/35 bg-gradient-to-br from-[#00f0ff]/12 to-transparent p-5 hover:border-[#00f0ff]/70 transition-all"
            >
              <div className="flex items-center justify-between">
                <FolderOpen className="h-5 w-5 text-[#00f0ff]" />
                <ArrowRight className="h-4 w-4 text-white/50 group-hover:translate-x-1 group-hover:text-white transition-all" />
              </div>
              <h2 className="mt-3 font-display text-lg font-bold text-white">
                Browse My Clips
              </h2>
              <p className="mt-1 text-xs text-white/65 leading-relaxed">
                Inspect demonstration clips, test 9:16 / 16:9 trim previews, and
                preview the 3/month download quota.
              </p>
            </Link>

            <Link
              href="/discover"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-white/30 transition-all"
            >
              <div className="flex items-center justify-between">
                <Compass className="h-5 w-5 text-[#c084fc]" />
                <ArrowRight className="h-4 w-4 text-white/50 group-hover:translate-x-1 group-hover:text-white transition-all" />
              </div>
              <h2 className="mt-3 font-display text-lg font-bold text-white">
                Explore Discover Feed
              </h2>
              <p className="mt-1 text-xs text-white/65 leading-relaxed">
                Browse sample GTA VI community clips and featured demonstration
                creators.
              </p>
            </Link>

            <Link
              href="/settings"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-white/30 transition-all"
            >
              <div className="flex items-center justify-between">
                <Settings className="h-5 w-5 text-white/75" />
                <ArrowRight className="h-4 w-4 text-white/50 group-hover:translate-x-1 group-hover:text-white transition-all" />
              </div>
              <h2 className="mt-3 font-display text-lg font-bold text-white">
                Studio Settings &amp; Profile
              </h2>
              <p className="mt-1 text-xs text-white/65 leading-relaxed">
                Persist default aspect ratios, caption presets, and manage local
                demo preview settings.
              </p>
            </Link>
          </div>
        </section>

        {/* Recent Studio Submissions */}
        <section className="vice-glass rounded-3xl border border-white/10 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Recent Clip Studio Submissions (Local Browser State)
              </h2>
              <p className="text-xs text-white/55 mt-0.5">
                Entries validated in Clip Studio appear here until backend job
                queues are connected.
              </p>
            </div>
            {drafts.length > 0 && (
              <button
                type="button"
                onClick={handleClearDrafts}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/70 hover:text-white hover:border-[#ff2e93]/50 transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear Local Drafts
              </button>
            )}
          </div>

          {clearedMessage && (
            <div className="mb-4">
              <SuccessState
                title="Local submission drafts cleared"
                message="Your browser preview list is now empty."
                onDismiss={() => setClearedMessage(false)}
              />
            </div>
          )}

          {drafts.length === 0 ? (
            <EmptyState
              title="No local Clip Studio submissions yet"
              description="Head to Clip Studio to validate a local gameplay file or submit a permitted VOD URL draft."
              action={
                <Link
                  href="/studio"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ff2e93] to-[#7c3aed] px-5 py-2.5 text-xs font-bold text-white"
                >
                  Go to Clip Studio
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              }
            />
          ) : (
            <div className="space-y-3">
              {drafts.map((draft) => (
                <div
                  key={draft.id}
                  className="rounded-2xl border border-white/10 bg-black/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display font-bold text-white truncate">
                        {draft.title}
                      </span>
                      <span className="rounded-md border border-[#00f0ff]/35 bg-[#00f0ff]/10 px-2 py-0.5 font-mono text-[10px] uppercase text-[#00f0ff]">
                        {draft.targetAspectRatio}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-white/60 truncate">
                      {draft.sourceType === "local-recording"
                        ? `Local File: ${draft.fileName} (${formatFileSize(draft.fileSizeBytes)})`
                        : `Permitted VOD (${draft.vodPlatform}): ${draft.vodUrl}`}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase text-white/70">
                    {draft.statusLabel}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Architecture Readiness */}
        <section className="vice-glass rounded-3xl border border-white/10 p-6">
          <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#00f0ff]" />
            Modular System Readiness
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3 text-xs">
            <div className="rounded-xl bg-black/40 border border-white/10 px-4 py-3 flex items-center justify-between">
              <span className="text-white/75">Phase 2 Web UI &amp; Routes</span>
              <span className="font-mono text-[#00f0ff]">ACTIVE</span>
            </div>
            <div className="rounded-xl bg-black/40 border border-white/10 px-4 py-3 flex items-center justify-between">
              <span className="text-white/75">Auth, DB &amp; Real Quota</span>
              <span className="font-mono text-white/45">UPCOMING</span>
            </div>
            <div className="rounded-xl bg-black/40 border border-white/10 px-4 py-3 flex items-center justify-between">
              <span className="text-white/75">Python + FFmpeg Engine</span>
              <span className="font-mono text-white/45">UPCOMING</span>
            </div>
          </div>
        </section>
      </div>
    </StudioLayout>
  );
}
