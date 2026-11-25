import type {
  CreatorProfilePreferences,
  LaunchCrewApplication,
  QuotaSummary,
  StudioPreferences,
  StudioSubmissionDraft,
} from "@/types/clipforge";
import {
  DEFAULT_CREATOR_PROFILE,
  DEFAULT_STUDIO_SETTINGS,
  INITIAL_SHELL_QUOTA,
} from "@/lib/constants";

/**
 * Modular API client & harmless local-preview storage boundary for ClipForge.
 *
 * Phase 2 Status:
 * - No real production backend, authentication, or Python + FFmpeg worker is connected yet.
 * - Harmless UI preferences and demo preview states can persist in browser localStorage.
 * - Sensitive personal data is NEVER persisted unnecessarily.
 */
export const BACKEND_BASE_URL =
  process.env.NEXT_PUBLIC_CLIPFORGE_API_URL ?? "";

const STORAGE_KEYS = {
  studioPrefs: "clipforge.phase2.studioPrefs",
  profilePrefs: "clipforge.phase2.profilePrefs",
  demoQuotaUsed: "clipforge.phase2.demoDownloadsUsed",
  submissionDrafts: "clipforge.phase2.submissionDrafts",
  launchCrewApplied: "clipforge.phase2.launchCrewDemo",
} as const;

export interface BackendHealthStatus {
  connected: boolean;
  mode: "phase-2-ui-preview" | "live-backend";
  message: string;
}

export async function getBackendStatus(): Promise<BackendHealthStatus> {
  return {
    connected: false,
    mode: "phase-2-ui-preview",
    message:
      "Phase 2 Website Active. Video processing, auth, and billing will connect to the Python + FFmpeg backend in later phases.",
  };
}

function safeReadJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const STORAGE_EVENT = "clipforge-storage-change";

export function subscribeClipForgeStorage(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener(STORAGE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(STORAGE_EVENT, handler);
  };
}

function safeWriteJson<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage quota or private-browsing errors cleanly
  }
}

export function loadStudioPreferences(): StudioPreferences {
  return safeReadJson<StudioPreferences>(
    STORAGE_KEYS.studioPrefs,
    DEFAULT_STUDIO_SETTINGS
  );
}

export function saveStudioPreferences(prefs: StudioPreferences): void {
  safeWriteJson(STORAGE_KEYS.studioPrefs, prefs);
}

export function loadProfilePreferences(): CreatorProfilePreferences {
  return safeReadJson<CreatorProfilePreferences>(
    STORAGE_KEYS.profilePrefs,
    DEFAULT_CREATOR_PROFILE
  );
}

export function saveProfilePreferences(profile: CreatorProfilePreferences): void {
  safeWriteJson(STORAGE_KEYS.profilePrefs, profile);
}

/**
 * UI-ONLY Preview Quota Helper.
 * Note: This does NOT constitute secure server-side quota enforcement.
 */
export function loadDemoQuotaSummary(): QuotaSummary {
  const usedRaw = safeReadJson<number>(STORAGE_KEYS.demoQuotaUsed, 0);
  const used = Math.max(
    0,
    Math.min(INITIAL_SHELL_QUOTA.monthlyDownloadLimit, usedRaw)
  );
  return {
    ...INITIAL_SHELL_QUOTA,
    successfulDownloadsUsed: used,
    remainingDownloads: Math.max(
      0,
      INITIAL_SHELL_QUOTA.monthlyDownloadLimit - used
    ),
  };
}

export function recordDemoSuccessfulDownload(): QuotaSummary {
  const current = loadDemoQuotaSummary();
  const nextUsed = Math.min(
    current.monthlyDownloadLimit,
    current.successfulDownloadsUsed + 1
  );
  safeWriteJson(STORAGE_KEYS.demoQuotaUsed, nextUsed);
  return loadDemoQuotaSummary();
}

export function resetDemoQuotaPreview(): QuotaSummary {
  safeWriteJson(STORAGE_KEYS.demoQuotaUsed, 0);
  return loadDemoQuotaSummary();
}

export function loadSubmissionDrafts(): StudioSubmissionDraft[] {
  return safeReadJson<StudioSubmissionDraft[]>(
    STORAGE_KEYS.submissionDrafts,
    []
  );
}

export function addSubmissionDraft(
  draft: StudioSubmissionDraft
): StudioSubmissionDraft[] {
  const existing = loadSubmissionDrafts();
  const next = [draft, ...existing].slice(0, 12);
  safeWriteJson(STORAGE_KEYS.submissionDrafts, next);
  return next;
}

export function clearSubmissionDrafts(): void {
  safeWriteJson(STORAGE_KEYS.submissionDrafts, []);
}

/**
 * Stores only harmless non-sensitive confirmation status (role & platform)
 * so the user sees their demo Launch Crew application state on reload without
 * saving email addresses in localStorage.
 */
export function saveDemoLaunchCrewSummary(
  app: Pick<LaunchCrewApplication, "role" | "primaryPlatform" | "submittedAtIso">
): void {
  safeWriteJson(STORAGE_KEYS.launchCrewApplied, app);
}

export function loadDemoLaunchCrewSummary(): Pick<
  LaunchCrewApplication,
  "role" | "primaryPlatform" | "submittedAtIso"
> | null {
  return safeReadJson(STORAGE_KEYS.launchCrewApplied, null);
}
