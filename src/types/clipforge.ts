export type ClipAspectRatio = "9:16" | "16:9";

export type CaptionStyleId = "vice-neon" | "cyan-pulse" | "sunset-chrome";

export type PlanId = "free" | "creator" | "syndicate";

export type AsyncUiStatus = "idle" | "loading" | "success" | "error";

export interface PlanDefinition {
  id: PlanId;
  name: string;
  tagline: string;
  priceMonthlyLabel: string;
  downloadsPerMonthLabel: string;
  monthlyDownloadLimit: number | null;
  maxResolution: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
}

export interface QuotaSummary {
  planId: PlanId;
  planName: string;
  billingCycleLabel: string;
  successfulDownloadsUsed: number;
  monthlyDownloadLimit: number;
  remainingDownloads: number;
}

export interface ShowcaseMoment {
  id: string;
  title: string;
  timestampRange: string;
  durationSec: number;
  intensityScore: number;
  signalTags: string[];
  sampleCaptionLines: string[];
  accentColor: "pink" | "cyan" | "purple";
}

export interface UploadAuthorization {
  confirmedOwnerOrPermitted: boolean;
  sourceType: "local-recording" | "authorized-vod-export";
}

export interface StudioSubmissionDraft {
  id: string;
  sourceType: "local-recording" | "permitted-vod-url";
  title: string;
  fileName?: string;
  fileSizeBytes?: number;
  mimeType?: string;
  vodUrl?: string;
  vodPlatform?: "Twitch" | "YouTube" | "Direct Creator Export";
  targetAspectRatio: ClipAspectRatio;
  captionStyle: CaptionStyleId;
  facecamSplit: boolean;
  authorizationConfirmed: boolean;
  createdAtIso: string;
  statusLabel: string;
}

export interface DemoClipItem {
  id: string;
  title: string;
  sourceSession: string;
  aspectRatio: ClipAspectRatio;
  captionStyle: CaptionStyleId;
  durationSec: number;
  trimStartSec: number;
  trimEndSec: number;
  hypeScore: number;
  tags: string[];
  sampleCaptionLines: string[];
  createdLabel: string;
  isDemonstrationData: true;
}

export type DiscoverCategory = "All" | "Heists" | "Stunts" | "Roleplay" | "Chaos";

export interface DiscoverCreator {
  id: string;
  handle: string;
  displayName: string;
  specialty: Exclude<DiscoverCategory, "All">;
  followersLabel: string;
  clipsCount: number;
  accent: "pink" | "cyan" | "purple";
  isDemonstrationData: true;
}

export interface DiscoverClipItem {
  id: string;
  title: string;
  creatorHandle: string;
  category: Exclude<DiscoverCategory, "All">;
  aspectRatio: ClipAspectRatio;
  captionStyle: CaptionStyleId;
  durationSec: number;
  hypeScore: number;
  viewsLabel: string;
  sampleCaptionLines: string[];
  isDemonstrationData: true;
}

export interface StudioPreferences {
  defaultAspectRatio: ClipAspectRatio;
  defaultCaptionStyle: CaptionStyleId;
  defaultFacecamSplit: boolean;
  requireOwnershipChecklist: boolean;
  showDemonstrationBadges: boolean;
}

export interface CreatorProfilePreferences {
  displayName: string;
  creatorHandle: string;
  role: "Streamer" | "Video Editor" | "Viewer / Curator";
  bio: string;
  primaryPlatform: "Twitch" | "YouTube" | "Kick" | "Local Recordings";
}

export interface LaunchCrewApplication {
  creatorName: string;
  creatorHandle: string;
  contactEmail: string;
  role: "Streamer" | "Editor" | "Viewer";
  primaryPlatform: "Twitch" | "YouTube" | "Kick" | "TikTok / Shorts";
  monthlyHours: "1-10 hrs" | "10-30 hrs" | "30+ hrs";
  notes: string;
  agreedAuthorizedOnly: boolean;
  submittedAtIso: string;
}
