import type {
  CaptionStyleId,
  CreatorProfilePreferences,
  DemoClipItem,
  DiscoverClipItem,
  DiscoverCreator,
  PlanDefinition,
  QuotaSummary,
  ShowcaseMoment,
  StudioPreferences,
} from "@/types/clipforge";

export const ALLOWED_VIDEO_EXTENSIONS = [".mp4", ".mov", ".mkv", ".webm"] as const;
export const ALLOWED_VIDEO_MIME_PREFIXES = ["video/mp4", "video/quicktime", "video/x-matroska", "video/webm"] as const;
export const MAX_LOCAL_FILE_SIZE_BYTES = 4 * 1024 * 1024 * 1024; // 4 GB UI validation cap for local browser preview

export const CAPTION_STYLES: Record<
  CaptionStyleId,
  {
    id: CaptionStyleId;
    label: string;
    description: string;
    highlightClass: string;
    baseClass: string;
    badgeGlow: string;
  }
> = {
  "vice-neon": {
    id: "vice-neon",
    label: "Vice Neon",
    description: "Hot magenta active word punch with crisp dark outline",
    highlightClass:
      "text-[#ff2e93] drop-shadow-[0_0_12px_rgba(255,46,147,0.85)]",
    baseClass: "text-white",
    badgeGlow: "from-[#ff2e93] to-[#a855f7]",
  },
  "cyan-pulse": {
    id: "cyan-pulse",
    label: "Miami Cyan",
    description: "Electric cyan spotlight built for fast action callouts",
    highlightClass:
      "text-[#00f0ff] drop-shadow-[0_0_12px_rgba(0,240,255,0.85)]",
    baseClass: "text-white/95",
    badgeGlow: "from-[#00f0ff] to-[#6366f1]",
  },
  "sunset-chrome": {
    id: "sunset-chrome",
    label: "Leonida Sunset",
    description: "Warm sunset amber and violet gradient emphasis",
    highlightClass:
      "text-[#ffb86c] drop-shadow-[0_0_12px_rgba(255,123,84,0.85)]",
    baseClass: "text-white",
    badgeGlow: "from-[#ff7b54] to-[#ff2e93]",
  },
};

export const SHOWCASE_MOMENTS: ShowcaseMoment[] = [
  {
    id: "moment-heist",
    title: "Ocean Drive Getaway",
    timestampRange: "01:14:22 — 01:15:04",
    durationSec: 42,
    intensityScore: 98,
    signalTags: ["Siren + Audio Peak", "Voice Hype", "High Motion"],
    sampleCaptionLines: [
      "NO WAY WE",
      "CLEARED THAT BRIDGE",
      "ON THREE RIMS!",
    ],
    accentColor: "pink",
  },
  {
    id: "moment-alley",
    title: "Neon Alley Ambush",
    timestampRange: "02:08:05 — 02:08:38",
    durationSec: 33,
    intensityScore: 94,
    signalTags: ["Rapid Scene Cut", "Squad Callout", "Explosion Peak"],
    sampleCaptionLines: [
      "LEFT ROOFTOP!",
      "WATCH THE",
      "CHOPPER LIGHT!",
    ],
    accentColor: "cyan",
  },
  {
    id: "moment-harbor",
    title: "Midnight Harbor Stunt",
    timestampRange: "02:41:19 — 02:41:49",
    durationSec: 30,
    intensityScore: 91,
    signalTags: ["Laugh Spike", "Physics Chaos", "Clean Cut"],
    sampleCaptionLines: [
      "WAIT DID THAT",
      "SPEEDBOAT JUST",
      "LAND ON THE PIER?!",
    ],
    accentColor: "purple",
  },
];

export const PRICING_PLANS: PlanDefinition[] = [
  {
    id: "free",
    name: "Street",
    tagline: "Test the pipeline on your own clips at zero cost.",
    priceMonthlyLabel: "₹0",
    downloadsPerMonthLabel: "3 successful downloads / calendar month",
    monthlyDownloadLimit: 3,
    maxResolution: "1080p HD",
    features: [
      "Exactly 3 successful clip downloads per calendar month",
      "Failed renders & timeline previews never consume quota",
      "9:16 vertical & 16:9 widescreen export presets",
      "Core neon animated caption templates",
      "Authorized local gameplay uploads (MP4 / MOV / MKV)",
    ],
  },
  {
    id: "creator",
    name: "Vice Creator",
    tagline: "Built for active streamers & daily short-form channels.",
    priceMonthlyLabel: "Coming Soon",
    downloadsPerMonthLabel: "40 successful downloads / calendar month",
    monthlyDownloadLimit: 40,
    maxResolution: "1080p 60fps",
    highlighted: true,
    badge: "Creator Choice",
    features: [
      "40 successful clip downloads per calendar month",
      "Split-screen facecam + gameplay auto-framing",
      "Custom neon font, glow & caption color presets",
      "Longer VOD upload window & priority worker queue",
      "Creator clip library with organized tags",
    ],
  },
  {
    id: "syndicate",
    name: "Syndicate",
    tagline: "For multi-channel networks, editors, and teams.",
    priceMonthlyLabel: "Coming Soon",
    downloadsPerMonthLabel: "150+ successful downloads / calendar month",
    monthlyDownloadLimit: 150,
    maxResolution: "4K / 60fps",
    features: [
      "High-volume monthly successful download allowance",
      "Shared team clip libraries & brand preset kits",
      "Permitted creator-owned channel VOD sync",
      "Batch export queue in both 9:16 & 16:9 simultaneously",
      "Dedicated Python/FFmpeg render lane",
    ],
  },
];

export const INITIAL_SHELL_QUOTA: QuotaSummary = {
  planId: "free",
  planName: "Street (Free Plan)",
  billingCycleLabel: "Current Calendar Month",
  successfulDownloadsUsed: 0,
  monthlyDownloadLimit: 3,
  remainingDownloads: 3,
};

/**
 * Demonstration-only sample clips for My Clips UI preview.
 * Clearly tagged as `isDemonstrationData: true`.
 */
export const DEMO_MY_CLIPS: DemoClipItem[] = [
  {
    id: "demo-clip-1",
    title: "Ocean Drive Bridge Escape",
    sourceSession: "Leonida Night Session #04 (Sample)",
    aspectRatio: "9:16",
    captionStyle: "vice-neon",
    durationSec: 42,
    trimStartSec: 4,
    trimEndSec: 38,
    hypeScore: 98,
    tags: ["Siren Peak", "High Motion", "Voice Hype"],
    sampleCaptionLines: ["NO WAY WE", "CLEARED THAT BRIDGE", "ON THREE RIMS!"],
    createdLabel: "Sample Demo Clip",
    isDemonstrationData: true,
  },
  {
    id: "demo-clip-2",
    title: "Chopper Spotlight Alley Hold",
    sourceSession: "Midnight Squad Co-op (Sample)",
    aspectRatio: "16:9",
    captionStyle: "cyan-pulse",
    durationSec: 33,
    trimStartSec: 2,
    trimEndSec: 31,
    hypeScore: 94,
    tags: ["Squad Callout", "Explosion Peak"],
    sampleCaptionLines: ["LEFT ROOFTOP!", "WATCH THE", "CHOPPER LIGHT!"],
    createdLabel: "Sample Demo Clip",
    isDemonstrationData: true,
  },
  {
    id: "demo-clip-3",
    title: "Pier Speedboat Ramp Launch",
    sourceSession: "Harbor Stunt Run (Sample)",
    aspectRatio: "9:16",
    captionStyle: "sunset-chrome",
    durationSec: 30,
    trimStartSec: 3,
    trimEndSec: 27,
    hypeScore: 91,
    tags: ["Laugh Spike", "Physics Chaos"],
    sampleCaptionLines: ["WAIT DID THAT", "SPEEDBOAT JUST", "LAND ON THE PIER?!"],
    createdLabel: "Sample Demo Clip",
    isDemonstrationData: true,
  },
  {
    id: "demo-clip-4",
    title: "Downtown Rain Drift Chain",
    sourceSession: "Vice Highway Drift (Sample)",
    aspectRatio: "9:16",
    captionStyle: "vice-neon",
    durationSec: 26,
    trimStartSec: 1,
    trimEndSec: 25,
    hypeScore: 89,
    tags: ["Clean Cut", "Engine Roar"],
    sampleCaptionLines: ["HOLD THAT", "DRIFT THROUGH", "THE NEON SIGN!"],
    createdLabel: "Sample Demo Clip",
    isDemonstrationData: true,
  },
];

/**
 * Demonstration-only featured creators & clips for Discover UI preview.
 */
export const DEMO_DISCOVER_CREATORS: DiscoverCreator[] = [
  {
    id: "creator-1",
    handle: "@neon_kairo",
    displayName: "KairoPlays (Demo)",
    specialty: "Heists",
    followersLabel: "148K followers",
    clipsCount: 34,
    accent: "pink",
    isDemonstrationData: true,
  },
  {
    id: "creator-2",
    handle: "@vice_valerie",
    displayName: "ValerieRP (Demo)",
    specialty: "Roleplay",
    followersLabel: "92K followers",
    clipsCount: 51,
    accent: "cyan",
    isDemonstrationData: true,
  },
  {
    id: "creator-3",
    handle: "@drift_soren",
    displayName: "SorenStunts (Demo)",
    specialty: "Stunts",
    followersLabel: "210K followers",
    clipsCount: 28,
    accent: "purple",
    isDemonstrationData: true,
  },
];

export const DEMO_DISCOVER_CLIPS: DiscoverClipItem[] = [
  {
    id: "disc-1",
    title: "Two-Car Vault Escape Under Neon Rain",
    creatorHandle: "@neon_kairo",
    category: "Heists",
    aspectRatio: "9:16",
    captionStyle: "vice-neon",
    durationSec: 38,
    hypeScore: 99,
    viewsLabel: "184K views (Sample)",
    sampleCaptionLines: ["SPLIT LEFT!", "THEY BLOCKED THE", "CAUSEWAY!"],
    isDemonstrationData: true,
  },
  {
    id: "disc-2",
    title: "Undercover Diner Negotiation Gone Wrong",
    creatorHandle: "@vice_valerie",
    category: "Roleplay",
    aspectRatio: "16:9",
    captionStyle: "cyan-pulse",
    durationSec: 47,
    hypeScore: 95,
    viewsLabel: "96K views (Sample)",
    sampleCaptionLines: ["WAIT... THAT", "WAS THE WRONG", "BRIEFCASE!"],
    isDemonstrationData: true,
  },
  {
    id: "disc-3",
    title: "Skyscraper Helipad Bike Transfer",
    creatorHandle: "@drift_soren",
    category: "Stunts",
    aspectRatio: "9:16",
    captionStyle: "sunset-chrome",
    durationSec: 24,
    hypeScore: 97,
    viewsLabel: "312K views (Sample)",
    sampleCaptionLines: ["NO PARACHUTE.", "JUST PURE", "MOMENTUM!"],
    isDemonstrationData: true,
  },
  {
    id: "disc-4",
    title: "Swamp Airboat vs Three Patrol Cruisers",
    creatorHandle: "@neon_kairo",
    category: "Chaos",
    aspectRatio: "9:16",
    captionStyle: "vice-neon",
    durationSec: 31,
    hypeScore: 93,
    viewsLabel: "141K views (Sample)",
    sampleCaptionLines: ["WHY IS THERE", "AN AIRBOAT ON", "THE INTERSTATE?!"],
    isDemonstrationData: true,
  },
];

export const DEFAULT_STUDIO_SETTINGS: StudioPreferences = {
  defaultAspectRatio: "9:16",
  defaultCaptionStyle: "vice-neon",
  defaultFacecamSplit: true,
  requireOwnershipChecklist: true,
  showDemonstrationBadges: true,
};

export const DEFAULT_CREATOR_PROFILE: CreatorProfilePreferences = {
  displayName: "Vice Creator (Local Preview)",
  creatorHandle: "@clipforge_creator",
  role: "Streamer",
  bio: "Turning long authorized gameplay sessions into crisp 9:16 and 16:9 highlights.",
  primaryPlatform: "Twitch",
};
