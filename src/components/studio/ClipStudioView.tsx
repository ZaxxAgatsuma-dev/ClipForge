"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type DragEvent,
  type FormEvent,
} from "react";
import {
  CheckCircle2,
  FileVideo,
  Link2,
  Monitor,
  ShieldCheck,
  Smartphone,
  UploadCloud,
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
  ALLOWED_VIDEO_EXTENSIONS,
  CAPTION_STYLES,
  DEFAULT_STUDIO_SETTINGS,
  MAX_LOCAL_FILE_SIZE_BYTES,
} from "@/lib/constants";
import {
  addSubmissionDraft,
  loadStudioPreferences,
  loadSubmissionDrafts,
  subscribeClipForgeStorage,
} from "@/lib/api/client";
import type {
  AsyncUiStatus,
  CaptionStyleId,
  ClipAspectRatio,
  StudioSubmissionDraft,
} from "@/types/clipforge";

type SourceTab = "local-recording" | "permitted-vod-url";
type VodPlatform = "Twitch" | "YouTube" | "Direct Creator Export";

const emptySubscribe = () => () => {};

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function ClipStudioView() {
  const savedDefaults = loadStudioPreferences() ?? DEFAULT_STUDIO_SETTINGS;

  const [sourceTab, setSourceTab] = useState<SourceTab>("local-recording");
  const [sessionTitle, setSessionTitle] = useState("");
  const [targetAspectRatio, setTargetAspectRatio] = useState<ClipAspectRatio>(
    savedDefaults.defaultAspectRatio
  );
  const [captionStyle, setCaptionStyle] = useState<CaptionStyleId>(
    savedDefaults.defaultCaptionStyle
  );
  const [facecamSplit, setFacecamSplit] = useState<boolean>(
    savedDefaults.defaultFacecamSplit
  );
  const [authorizationConfirmed, setAuthorizationConfirmed] = useState(false);

  // Local File Upload State
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [videoMeta, setVideoMeta] = useState<{
    width: number;
    height: number;
    durationSec: number;
  } | null>(null);
  const [previewPlaybackWarning, setPreviewPlaybackWarning] = useState<
    string | null
  >(null);

  // Permitted VOD URL State
  const [vodPlatform, setVodPlatform] = useState<VodPlatform>("Twitch");
  const [vodUrl, setVodUrl] = useState("");

  // Form Feedback State
  const [status, setStatus] = useState<AsyncUiStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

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

  // Clean up object URL when previewUrl changes or component unmounts
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function clearSelectedFile() {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl(null);
    setVideoMeta(null);
    setPreviewPlaybackWarning(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function validateAndAttachFile(file: File) {
    setStatus("idle");
    setErrorMessage("");
    setSuccessMessage("");
    setPreviewPlaybackWarning(null);
    setVideoMeta(null);

    const lowerName = file.name.toLowerCase();
    const hasAllowedExt = ALLOWED_VIDEO_EXTENSIONS.some((ext) =>
      lowerName.endsWith(ext)
    );
    const hasVideoMime = file.type.startsWith("video/");

    if (!hasAllowedExt && !hasVideoMime) {
      clearSelectedFile();
      setStatus("error");
      setErrorMessage(
        `Unsupported file "${file.name}". Please select a valid gameplay video (${ALLOWED_VIDEO_EXTENSIONS.join(", ")}).`
      );
      return;
    }

    if (file.size === 0) {
      clearSelectedFile();
      setStatus("error");
      setErrorMessage("The selected file appears to be empty (0 bytes).");
      return;
    }

    if (file.size > MAX_LOCAL_FILE_SIZE_BYTES) {
      clearSelectedFile();
      setStatus("error");
      setErrorMessage(
        `File size (${formatBytes(file.size)}) exceeds the 4 GB browser preview limit.`
      );
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const nextUrl = URL.createObjectURL(file);
    setSelectedFile(file);
    setPreviewUrl(nextUrl);

    if (!sessionTitle.trim()) {
      const cleanTitle = file.name.replace(/\.[^/.]+$/, "");
      setSessionTitle(cleanTitle);
    }
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      validateAndAttachFile(file);
    }
  }

  function validateVodUrl(rawUrl: string, platform: VodPlatform): string | null {
    let parsed: URL;
    try {
      parsed = new URL(rawUrl.trim());
    } catch {
      return "Please enter a valid HTTPS URL (for example: https://www.twitch.tv/videos/...).";
    }

    if (parsed.protocol !== "https:") {
      return "Only secure HTTPS URLs are accepted.";
    }

    const host = parsed.hostname.toLowerCase();
    if (platform === "Twitch" && !host.includes("twitch.tv")) {
      return "Selected platform is Twitch, so please provide a valid twitch.tv VOD URL you own.";
    }
    if (
      platform === "YouTube" &&
      !host.includes("youtube.com") &&
      !host.includes("youtu.be")
    ) {
      return "Selected platform is YouTube, so please provide a valid youtube.com or youtu.be URL you own.";
    }
    return null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!authorizationConfirmed) {
      setStatus("error");
      setErrorMessage(
        "Authorization required: confirm that you recorded or hold permission to process this footage."
      );
      return;
    }

    if (sessionTitle.trim().length < 3) {
      setStatus("error");
      setErrorMessage("Please provide a session title (at least 3 characters).");
      return;
    }

    if (sourceTab === "local-recording") {
      if (!selectedFile) {
        setStatus("error");
        setErrorMessage(
          "Please attach a valid local video file before saving your studio draft."
        );
        return;
      }
    } else {
      const urlError = validateVodUrl(vodUrl, vodPlatform);
      if (urlError) {
        setStatus("error");
        setErrorMessage(urlError);
        return;
      }
    }

    setStatus("loading");

    window.setTimeout(() => {
      const draft: StudioSubmissionDraft = {
        id: `draft-${Date.now()}`,
        sourceType: sourceTab,
        title: sessionTitle.trim(),
        fileName: sourceTab === "local-recording" ? selectedFile?.name : undefined,
        fileSizeBytes:
          sourceTab === "local-recording" ? selectedFile?.size : undefined,
        mimeType:
          sourceTab === "local-recording"
            ? selectedFile?.type || "video/unknown"
            : undefined,
        vodUrl: sourceTab === "permitted-vod-url" ? vodUrl.trim() : undefined,
        vodPlatform:
          sourceTab === "permitted-vod-url" ? vodPlatform : undefined,
        targetAspectRatio,
        captionStyle,
        facecamSplit,
        authorizationConfirmed: true,
        createdAtIso: new Date().toISOString(),
        statusLabel: "Validated Draft (Backend Pending)",
      };

      addSubmissionDraft(draft);
      setStatus("success");
      setSuccessMessage(
        sourceTab === "local-recording"
          ? `"${draft.title}" passed local file checks and is saved to your browser drafts. Python + FFmpeg upload & AI highlight detection will process these drafts in a future phase.`
          : `Permitted ${vodPlatform} VOD link validated for "${draft.title}" and saved locally. OAuth & official API ingestion will be wired in the backend phase.`
      );
    }, 450);
  }

  return (
    <StudioLayout pageTitle="Clip Studio" pageBadge="Ingestion UI">
      <div className="space-y-6">
        {/* Header Card */}
        <section className="vice-glass rounded-3xl border border-white/10 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00f0ff]">
                Authorised Media Ingestion
              </span>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-white">
                Clip Studio
              </h1>
              <p className="mt-1.5 text-sm text-white/65 max-w-2xl">
                Validate local gameplay recordings with an instant browser video
                preview, or stage a permitted creator-owned VOD URL. No fake AI
                processing—real FFmpeg workers connect in upcoming phases.
              </p>
            </div>
            <Link
              href="/clips"
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/85 hover:border-[#00f0ff]/60 hover:text-white transition-colors"
            >
              View Demo Clips &rarr;
            </Link>
          </div>

          {/* Source Switcher */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setSourceTab("local-recording");
                setStatus("idle");
                setErrorMessage("");
              }}
              className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all ${
                sourceTab === "local-recording"
                  ? "border-[#00f0ff]/65 bg-[#00f0ff]/10 shadow-[0_0_24px_rgba(0,240,255,0.16)]"
                  : "border-white/10 bg-white/[0.02] hover:border-white/25"
              }`}
            >
              <UploadCloud className="h-5 w-5 text-[#00f0ff] shrink-0" />
              <div>
                <p className="font-display text-sm font-bold text-white">
                  Authorised Local Upload
                </p>
                <p className="text-xs text-white/55">
                  MP4, MOV, MKV, WEBM with live browser preview
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setSourceTab("permitted-vod-url");
                setStatus("idle");
                setErrorMessage("");
              }}
              className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all ${
                sourceTab === "permitted-vod-url"
                  ? "border-[#ff2e93]/65 bg-[#ff2e93]/10 shadow-[0_0_24px_rgba(255,46,147,0.16)]"
                  : "border-white/10 bg-white/[0.02] hover:border-white/25"
              }`}
            >
              <Link2 className="h-5 w-5 text-[#ff2e93] shrink-0" />
              <div>
                <p className="font-display text-sm font-bold text-white">
                  Permitted VOD URL
                </p>
                <p className="text-xs text-white/55">
                  Creator-owned Twitch, YouTube, or direct export links
                </p>
              </div>
            </button>
          </div>

          {/* Feedback Banners */}
          <div className="mt-5 space-y-3">
            {status === "loading" && (
              <LoadingState
                title="Validating studio submission..."
                description="Checking file/URL constraints and authorization attestation locally."
              />
            )}
            {status === "error" && (
              <ErrorState
                title="Submission rejected"
                message={errorMessage}
                onDismiss={() => setStatus("idle")}
              />
            )}
            {status === "success" && (
              <SuccessState
                title="Validated & Staged Locally"
                badge="Backend Pending"
                message={successMessage}
                onDismiss={() => setStatus("idle")}
              />
            )}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-6" noValidate>
            {sourceTab === "local-recording" ? (
              <div className="space-y-4">
                {/* Drag & Drop / Picker */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all ${
                    isDragging
                      ? "border-[#00f0ff] bg-[#00f0ff]/10"
                      : "border-white/20 bg-black/35 hover:border-[#00f0ff]/55"
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".mp4,.mov,.mkv,.webm,video/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) validateAndAttachFile(file);
                    }}
                    className="sr-only"
                  />
                  <FileVideo className="mx-auto h-8 w-8 text-[#00f0ff]" />
                  <p className="mt-3 font-display text-base font-bold text-white">
                    Drop your gameplay recording here, or click to browse
                  </p>
                  <p className="mt-1 text-xs text-white/55">
                    Supported extensions: MP4, MOV, MKV, WEBM (up to 4 GB for
                    browser preview). Stays 100% on your device right now.
                  </p>
                </div>

                {/* Real Browser Video Preview */}
                {selectedFile && previewUrl && (
                  <div className="rounded-2xl border border-white/15 bg-black/55 p-4 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <CheckCircle2 className="h-4 w-4 text-[#00f0ff] shrink-0" />
                        <span className="text-sm font-semibold text-white truncate">
                          {selectedFile.name}
                        </span>
                        <span className="font-mono text-xs text-white/50 shrink-0">
                          ({formatBytes(selectedFile.size)})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={clearSelectedFile}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white/70 hover:text-white"
                      >
                        <X className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                      <video
                        key={previewUrl}
                        src={previewUrl}
                        controls
                        playsInline
                        onLoadedMetadata={(e) => {
                          const el = e.currentTarget;
                          setVideoMeta({
                            width: el.videoWidth,
                            height: el.videoHeight,
                            durationSec: el.duration,
                          });
                        }}
                        onError={() =>
                          setPreviewPlaybackWarning(
                            "File passed format validation, but your browser cannot decode this specific video codec natively (common with some MKV/HEVC recordings). FFmpeg normalization in the backend phase will handle this automatically."
                          )
                        }
                        className="w-full max-h-[340px] object-contain mx-auto"
                      />
                    </div>

                    {previewPlaybackWarning ? (
                      <p className="rounded-xl border border-[#ffb86c]/35 bg-[#ffb86c]/10 px-3.5 py-2.5 text-xs text-[#ffd5a6]">
                        {previewPlaybackWarning}
                      </p>
                    ) : (
                      videoMeta && (
                        <div className="flex flex-wrap gap-3 font-mono text-xs text-white/65">
                          <span className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1">
                            Resolution: {videoMeta.width}&times;{videoMeta.height}
                          </span>
                          <span className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1">
                            Duration: {formatDuration(videoMeta.durationSec)}
                          </span>
                          <span className="rounded-lg bg-white/5 border border-white/10 px-2.5 py-1">
                            MIME: {selectedFile.type || "detected by extension"}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-black/40 p-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="vod-platform"
                      className="block font-mono text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
                    >
                      Permitted Source
                    </label>
                    <select
                      id="vod-platform"
                      value={vodPlatform}
                      onChange={(e) =>
                        setVodPlatform(e.target.value as VodPlatform)
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#090912] px-3.5 py-2.5 text-sm text-white focus:border-[#ff2e93] focus:outline-none"
                    >
                      <option value="Twitch">Twitch (My Channel VOD)</option>
                      <option value="YouTube">YouTube (My Channel VOD)</option>
                      <option value="Direct Creator Export">
                        Direct Creator Export URL
                      </option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="vod-url"
                      className="block font-mono text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
                    >
                      HTTPS VOD / Media URL
                    </label>
                    <input
                      id="vod-url"
                      type="url"
                      value={vodUrl}
                      onChange={(e) => setVodUrl(e.target.value)}
                      placeholder={
                        vodPlatform === "Twitch"
                          ? "https://www.twitch.tv/videos/123456789"
                          : vodPlatform === "YouTube"
                            ? "https://www.youtube.com/watch?v=..."
                            : "https://cdn.example.com/my-gameplay.mp4"
                      }
                      className="w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#ff2e93] focus:outline-none"
                    />
                  </div>
                </div>

                <p className="text-xs text-white/55 leading-relaxed">
                  Platform Compliance Policy: ClipForge does not scrape
                  restricted streams or bypass DRM. In future backend phases,
                  Twitch and YouTube imports will require official OAuth creator
                  verification.
                </p>
              </div>
            )}

            {/* Session Metadata & Export Target */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="studio-title"
                  className="block font-mono text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
                >
                  Session Title
                </label>
                <input
                  id="studio-title"
                  type="text"
                  value={sessionTitle}
                  onChange={(e) => setSessionTitle(e.target.value)}
                  placeholder="e.g. Vice Harbor Heist Run #07"
                  className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#00f0ff] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="studio-caption"
                  className="block font-mono text-[11px] uppercase tracking-wider text-white/60 mb-1.5"
                >
                  Preferred Caption Preset
                </label>
                <select
                  id="studio-caption"
                  value={captionStyle}
                  onChange={(e) =>
                    setCaptionStyle(e.target.value as CaptionStyleId)
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#090912] px-3.5 py-2.5 text-sm text-white focus:border-[#00f0ff] focus:outline-none"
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
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setTargetAspectRatio("9:16")}
                className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-xs sm:text-sm font-semibold transition-all ${
                  targetAspectRatio === "9:16"
                    ? "border-[#00f0ff] bg-[#00f0ff]/15 text-white"
                    : "border-white/10 bg-white/[0.02] text-white/65"
                }`}
              >
                <Smartphone className="h-4 w-4 text-[#00f0ff]" />
                9:16 Vertical
              </button>

              <button
                type="button"
                onClick={() => setTargetAspectRatio("16:9")}
                className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-xs sm:text-sm font-semibold transition-all ${
                  targetAspectRatio === "16:9"
                    ? "border-[#ff2e93] bg-[#ff2e93]/15 text-white"
                    : "border-white/10 bg-white/[0.02] text-white/65"
                }`}
              >
                <Monitor className="h-4 w-4 text-[#ff2e93]" />
                16:9 Widescreen
              </button>

              <button
                type="button"
                onClick={() => setFacecamSplit((prev) => !prev)}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-xs text-white/80 hover:border-white/25"
              >
                <span>Facecam Split</span>
                <span
                  className={`font-mono uppercase px-2 py-0.5 rounded ${
                    facecamSplit
                      ? "bg-[#00f0ff]/20 text-[#00f0ff]"
                      : "bg-white/10 text-white/45"
                  }`}
                >
                  {facecamSplit ? "ON" : "OFF"}
                </span>
              </button>
            </div>

            {/* Authorization Checkbox */}
            <label className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/40 p-4 cursor-pointer hover:border-white/25 transition-colors">
              <input
                type="checkbox"
                checked={authorizationConfirmed}
                onChange={(e) => setAuthorizationConfirmed(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#ff2e93]"
              />
              <span className="text-xs sm:text-sm text-white/75 leading-relaxed">
                I confirm that I recorded this gameplay footage myself or hold
                explicit authorization from the creator/rights owner to clip and
                transform it.
              </span>
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white/50">
                <ShieldCheck className="h-4 w-4 text-[#00f0ff]" />
                Validates locally &bull; Python + FFmpeg queue comes in Phase 4+
              </span>
              <button
                type="submit"
                disabled={status === "loading"}
                className="rounded-xl bg-gradient-to-r from-[#ff2e93] via-[#c026d3] to-[#7c3aed] px-6 py-3 text-sm font-bold text-white shadow-[0_0_25px_rgba(255,46,147,0.4)] hover:brightness-110 transition-all disabled:opacity-60"
              >
                {status === "loading"
                  ? "Validating..."
                  : "Validate & Stage Draft"}
              </button>
            </div>
          </form>
        </section>

        {/* Staged Drafts List */}
        <section className="vice-glass rounded-3xl border border-white/10 p-6">
          <h2 className="font-display text-lg font-bold text-white mb-4">
            Staged Local Drafts ({drafts.length})
          </h2>
          {drafts.length === 0 ? (
            <EmptyState
              title="No staged submissions yet"
              description="Validate a local recording or permitted VOD URL above to see it staged here."
            />
          ) : (
            <div className="space-y-2.5">
              {drafts.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-white">{item.title}</p>
                    <p className="text-white/55 mt-0.5">
                      {item.sourceType === "local-recording"
                        ? `${item.fileName} (${formatBytes(item.fileSizeBytes ?? 0)})`
                        : `${item.vodPlatform}: ${item.vodUrl}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="rounded bg-[#00f0ff]/15 px-2 py-0.5 text-[#00f0ff]">
                      {item.targetAspectRatio}
                    </span>
                    <span className="rounded bg-white/10 px-2 py-0.5 text-white/75">
                      {item.statusLabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </StudioLayout>
  );
}
