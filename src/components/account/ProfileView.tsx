"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { Info, Link2, RotateCcw, Save, User } from "lucide-react";
import { StudioLayout } from "@/components/studio/StudioLayout";
import {
  ErrorState,
  LoadingState,
  SuccessState,
} from "@/components/shared/StateFeedback";
import { DEFAULT_CREATOR_PROFILE } from "@/lib/constants";
import {
  loadProfilePreferences,
  saveProfilePreferences,
} from "@/lib/api/client";
import type {
  AsyncUiStatus,
  CreatorProfilePreferences,
} from "@/types/clipforge";

const emptySubscribe = () => () => {};

function ProfileFormInner() {
  const [form, setForm] = useState<CreatorProfilePreferences>(() =>
    loadProfilePreferences()
  );
  const [status, setStatus] = useState<AsyncUiStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (form.displayName.trim().length < 2) {
      setStatus("error");
      setErrorMessage("Display name must be at least 2 characters.");
      return;
    }
    if (!form.creatorHandle.trim().startsWith("@")) {
      setStatus("error");
      setErrorMessage("Creator handle should start with '@' (e.g. @vice_pro).");
      return;
    }

    setStatus("loading");
    window.setTimeout(() => {
      saveProfilePreferences({
        ...form,
        displayName: form.displayName.trim(),
        creatorHandle: form.creatorHandle.trim(),
        bio: form.bio.trim(),
      });
      setStatus("success");
    }, 300);
  }

  function handleReset() {
    setForm(DEFAULT_CREATOR_PROFILE);
    saveProfilePreferences(DEFAULT_CREATOR_PROFILE);
    setStatus("success");
  }

  return (
    <div className="space-y-6">
      {/* Honest Auth Notice */}
      <div className="rounded-2xl border border-[#00f0ff]/30 bg-[#00f0ff]/10 px-5 py-3.5 flex items-start gap-3">
        <Info className="h-5 w-5 shrink-0 text-[#00f0ff] mt-0.5" />
        <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
          <strong className="text-white">Local Profile Preferences:</strong>{" "}
          Real user authentication is not implemented yet. Harmless display
          preferences below are saved locally in your browser—no passwords or
          sensitive personal details are stored.
        </p>
      </div>

      <section className="vice-glass rounded-3xl border border-white/10 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#ff2e93]/40 bg-[#ff2e93]/10">
              <User className="h-5 w-5 text-[#ff85c0]" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-extrabold text-white">
                Creator Profile
              </h1>
              <p className="text-xs text-white/55">
                Customize how your studio identity appears across the UI
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-white/75 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Defaults
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {status === "loading" && (
            <LoadingState
              title="Saving local profile preferences..."
              description="Updating browser localStorage only."
            />
          )}
          {status === "error" && (
            <ErrorState
              title="Invalid profile details"
              message={errorMessage}
              onDismiss={() => setStatus("idle")}
            />
          )}
          {status === "success" && (
            <SuccessState
              title="Profile preferences saved locally"
              badge="Browser Storage"
              message="Your display name and studio creator settings are updated in this browser."
              onDismiss={() => setStatus("idle")}
            />
          )}
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="prof-name"
                className="block font-mono text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
              >
                Display Name
              </label>
              <input
                id="prof-name"
                type="text"
                value={form.displayName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, displayName: e.target.value }))
                }
                className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[#00f0ff] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="prof-handle"
                className="block font-mono text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
              >
                Creator Handle
              </label>
              <input
                id="prof-handle"
                type="text"
                value={form.creatorHandle}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    creatorHandle: e.target.value,
                  }))
                }
                className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[#00f0ff] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="prof-role"
                className="block font-mono text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
              >
                Creator Role
              </label>
              <select
                id="prof-role"
                value={form.role}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    role: e.target.value as CreatorProfilePreferences["role"],
                  }))
                }
                className="w-full rounded-xl border border-white/15 bg-[#090912] px-3.5 py-2.5 text-sm text-white focus:border-[#00f0ff] focus:outline-none"
              >
                <option value="Streamer">Streamer</option>
                <option value="Video Editor">Video Editor</option>
                <option value="Viewer / Curator">Viewer / Curator</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="prof-platform"
                className="block font-mono text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
              >
                Primary Source
              </label>
              <select
                id="prof-platform"
                value={form.primaryPlatform}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    primaryPlatform: e.target
                      .value as CreatorProfilePreferences["primaryPlatform"],
                  }))
                }
                className="w-full rounded-xl border border-white/15 bg-[#090912] px-3.5 py-2.5 text-sm text-white focus:border-[#00f0ff] focus:outline-none"
              >
                <option value="Twitch">Twitch</option>
                <option value="YouTube">YouTube</option>
                <option value="Kick">Kick</option>
                <option value="Local Recordings">Local Recordings</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="prof-bio"
              className="block font-mono text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
            >
              Channel Bio
            </label>
            <textarea
              id="prof-bio"
              rows={3}
              value={form.bio}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, bio: e.target.value }))
              }
              className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[#00f0ff] focus:outline-none"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ff2e93] to-[#7c3aed] px-6 py-3 text-sm font-bold text-white shadow-[0_0_24px_rgba(255,46,147,0.35)] hover:brightness-110 transition-all"
            >
              <Save className="h-4 w-4" />
              Save Local Profile
            </button>
          </div>
        </form>
      </section>

      {/* Connected Channels Placeholder (No Fake OAuth) */}
      <section className="vice-glass rounded-3xl border border-white/10 p-6">
        <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
          <Link2 className="h-4 w-4 text-[#00f0ff]" />
          Authorized Channel Connections (OAuth Planned)
        </h2>
        <p className="mt-1 text-xs text-white/60">
          Official OAuth integrations will allow importing only VODs you own.
          Disabled until backend authentication is added.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 flex items-center justify-between">
            <div>
              <p className="font-bold text-sm text-white">Twitch Channel</p>
              <p className="text-xs text-white/50">Official Helix OAuth</p>
            </div>
            <button
              type="button"
              disabled
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[10px] uppercase text-white/45 cursor-not-allowed"
            >
              Auth Pending
            </button>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 flex items-center justify-between">
            <div>
              <p className="font-bold text-sm text-white">YouTube Studio</p>
              <p className="text-xs text-white/50">Creator-owned VOD API</p>
            </div>
            <button
              type="button"
              disabled
              className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[10px] uppercase text-white/45 cursor-not-allowed"
            >
              Auth Pending
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ProfileView() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <StudioLayout pageTitle="Profile" pageBadge="Local Prefs">
      {isClient ? (
        <ProfileFormInner />
      ) : (
        <LoadingState title="Loading creator profile..." />
      )}
    </StudioLayout>
  );
}
