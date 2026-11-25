"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { CreditCard, RotateCcw, Save, Settings } from "lucide-react";
import { StudioLayout } from "@/components/studio/StudioLayout";
import {
  LoadingState,
  SuccessState,
} from "@/components/shared/StateFeedback";
import {
  CAPTION_STYLES,
  DEFAULT_STUDIO_SETTINGS,
  INITIAL_SHELL_QUOTA,
} from "@/lib/constants";
import {
  loadDemoQuotaSummary,
  loadStudioPreferences,
  resetDemoQuotaPreview,
  saveStudioPreferences,
  subscribeClipForgeStorage,
} from "@/lib/api/client";
import type {
  AsyncUiStatus,
  CaptionStyleId,
  ClipAspectRatio,
  StudioPreferences,
} from "@/types/clipforge";

const emptySubscribe = () => () => {};

function SettingsFormInner() {
  const [prefs, setPrefs] = useState<StudioPreferences>(() =>
    loadStudioPreferences()
  );
  const [status, setStatus] = useState<AsyncUiStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const quotaJson = useSyncExternalStore(
    subscribeClipForgeStorage,
    () => JSON.stringify(loadDemoQuotaSummary()),
    () => JSON.stringify(INITIAL_SHELL_QUOTA)
  );
  const quota = JSON.parse(quotaJson) as typeof INITIAL_SHELL_QUOTA;

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    window.setTimeout(() => {
      saveStudioPreferences(prefs);
      setStatus("success");
      setStatusMessage(
        "Default aspect ratio, caption style, and Clip Studio preferences saved locally in your browser."
      );
    }, 280);
  }

  function handleResetDefaults() {
    setPrefs(DEFAULT_STUDIO_SETTINGS);
    saveStudioPreferences(DEFAULT_STUDIO_SETTINGS);
    setStatus("success");
    setStatusMessage("Studio preferences restored to default settings.");
  }

  function handleResetQuota() {
    resetDemoQuotaPreview();
    setStatus("success");
    setStatusMessage(
      "UI preview quota reset to 3 / 3 successful downloads for demonstration testing."
    );
  }

  return (
    <div className="space-y-6">
      <section className="vice-glass rounded-3xl border border-white/10 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#00f0ff]/40 bg-[#00f0ff]/10">
              <Settings className="h-5 w-5 text-[#00f0ff]" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-extrabold text-white">
                Studio Settings
              </h1>
              <p className="text-xs text-white/55">
                Harmless defaults saved in browser localStorage for Clip Studio
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-white/75 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Defaults
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {status === "loading" && (
            <LoadingState
              title="Saving studio preferences..."
              description="Persisting non-sensitive defaults in localStorage."
            />
          )}
          {status === "success" && (
            <SuccessState
              title="Settings updated"
              badge="Local Prefs"
              message={statusMessage}
              onDismiss={() => setStatus("idle")}
            />
          )}
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="set-aspect"
                className="block font-mono text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
              >
                Default Export Format
              </label>
              <select
                id="set-aspect"
                value={prefs.defaultAspectRatio}
                onChange={(e) =>
                  setPrefs((prev) => ({
                    ...prev,
                    defaultAspectRatio: e.target.value as ClipAspectRatio,
                  }))
                }
                className="w-full rounded-xl border border-white/15 bg-[#090912] px-3.5 py-2.5 text-sm text-white focus:border-[#00f0ff] focus:outline-none"
              >
                <option value="9:16">9:16 Vertical (Shorts / Reels / TikTok)</option>
                <option value="16:9">16:9 Widescreen (YouTube)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="set-caption"
                className="block font-mono text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
              >
                Default Caption Preset
              </label>
              <select
                id="set-caption"
                value={prefs.defaultCaptionStyle}
                onChange={(e) =>
                  setPrefs((prev) => ({
                    ...prev,
                    defaultCaptionStyle: e.target.value as CaptionStyleId,
                  }))
                }
                className="w-full rounded-xl border border-white/15 bg-[#090912] px-3.5 py-2.5 text-sm text-white focus:border-[#00f0ff] focus:outline-none"
              >
                {(Object.keys(CAPTION_STYLES) as CaptionStyleId[]).map((id) => (
                  <option key={id} value={id}>
                    {CAPTION_STYLES[id].label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-4 cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-white">
                  Default Facecam Split for 9:16
                </p>
                <p className="text-xs text-white/55">
                  Start new 9:16 studio sessions with the top webcam region
                  enabled
                </p>
              </div>
              <input
                type="checkbox"
                checked={prefs.defaultFacecamSplit}
                onChange={(e) =>
                  setPrefs((prev) => ({
                    ...prev,
                    defaultFacecamSplit: e.target.checked,
                  }))
                }
                className="h-4 w-4 accent-[#00f0ff]"
              />
            </label>

            <label className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-4 cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-white">
                  Show Demonstration Content Badges
                </p>
                <p className="text-xs text-white/55">
                  Keep clear sample-data labels visible across Discover and My
                  Clips
                </p>
              </div>
              <input
                type="checkbox"
                checked={prefs.showDemonstrationBadges}
                onChange={(e) =>
                  setPrefs((prev) => ({
                    ...prev,
                    showDemonstrationBadges: e.target.checked,
                  }))
                }
                className="h-4 w-4 accent-[#ff2e93]"
              />
            </label>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ff2e93] to-[#7c3aed] px-6 py-3 text-sm font-bold text-white shadow-[0_0_24px_rgba(255,46,147,0.35)] hover:brightness-110 transition-all"
            >
              <Save className="h-4 w-4" />
              Save Studio Settings
            </button>
          </div>
        </form>
      </section>

      {/* Plan & Quota Overview (No Fake Billing) */}
      <section className="vice-glass rounded-3xl border border-white/10 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-[#ff2e93]" />
              Plan &amp; Quota Preview (No Billing Connected)
            </h2>
            <p className="mt-1 text-xs text-white/60 leading-relaxed max-w-xl">
              Current UI Preview Tier: <strong className="text-white">{quota.planName}</strong>{" "}
              — {quota.remainingDownloads} of {quota.monthlyDownloadLimit}{" "}
              successful downloads remaining this calendar month. Real billing
              and server-enforced quotas will arrive in a later phase.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetQuota}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#00f0ff]/45 bg-[#00f0ff]/10 px-4 py-2 text-xs font-semibold text-white hover:bg-[#00f0ff]/20 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#00f0ff]" />
            Reset Demo Quota (3/3)
          </button>
        </div>
      </section>
    </div>
  );
}

export function SettingsView() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <StudioLayout pageTitle="Settings" pageBadge="Preferences">
      {isClient ? (
        <SettingsFormInner />
      ) : (
        <LoadingState title="Loading studio settings..." />
      )}
    </StudioLayout>
  );
}
