"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Check, Rocket, ShieldCheck, Users } from "lucide-react";
import {
  ErrorState,
  LoadingState,
  SuccessState,
} from "@/components/shared/StateFeedback";
import {
  loadDemoLaunchCrewSummary,
  saveDemoLaunchCrewSummary,
} from "@/lib/api/client";
import type { AsyncUiStatus, LaunchCrewApplication } from "@/types/clipforge";

const PERKS = [
  "Early test access as Python + FFmpeg clipping lanes roll out",
  "Direct feedback loop on Vice-night caption presets & 9:16 framing",
  "Locked-in Street Free quota (3 successful downloads/month) + Crew badge",
];

export function LaunchCrewSection() {
  const [creatorName, setCreatorName] = useState("");
  const [creatorHandle, setCreatorHandle] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [role, setRole] = useState<LaunchCrewApplication["role"]>("Streamer");
  const [primaryPlatform, setPrimaryPlatform] =
    useState<LaunchCrewApplication["primaryPlatform"]>("Twitch");
  const [monthlyHours, setMonthlyHours] =
    useState<LaunchCrewApplication["monthlyHours"]>("10-30 hrs");
  const [notes, setNotes] = useState("");
  const [agreedAuthorizedOnly, setAgreedAuthorizedOnly] = useState(false);

  const [status, setStatus] = useState<AsyncUiStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [submittedDemo, setSubmittedDemo] = useState<Pick<
    LaunchCrewApplication,
    "role" | "primaryPlatform" | "submittedAtIso"
  > | null>(null);
  const demoSummary =
    submittedDemo ?? (isClient ? loadDemoLaunchCrewSummary() : null);

  function validateForm(): string | null {
    if (creatorName.trim().length < 2) {
      return "Please enter your name or channel name (at least 2 characters).";
    }
    if (creatorHandle.trim().length < 2) {
      return "Please enter your creator handle (e.g., @vice_creator).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(contactEmail.trim())) {
      return "Please enter a valid contact email address.";
    }
    if (!agreedAuthorizedOnly) {
      return "Please confirm you will only submit authorized gameplay recordings you own or have permission to clip.";
    }
    return null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setStatus("error");
      setErrorMessage(validationError);
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    // Honest local/demo submission feedback (not sent to a production database yet)
    window.setTimeout(() => {
      const summary = {
        role,
        primaryPlatform,
        submittedAtIso: new Date().toISOString(),
      };
      saveDemoLaunchCrewSummary(summary);
      setSubmittedDemo(summary);
      setStatus("success");
      setContactEmail("");
    }, 450);
  }

  return (
    <section
      id="launch-crew"
      className="relative z-10 py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#ff2e93]">
              06 // Early Access Programme
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Join the{" "}
              <span className="bg-gradient-to-r from-[#ff2e93] via-[#a855f7] to-[#00f0ff] bg-clip-text text-transparent">
                Launch Crew.
              </span>
            </h2>
            <p className="mt-4 text-white/70 text-base sm:text-lg leading-relaxed">
              We&apos;re recruiting GTA VI streamers, clip editors, and
              community curators to help shape ClipForge before our Python +
              FFmpeg cloud pipeline opens up.
            </p>

            <ul className="mt-8 space-y-3.5">
              {PERKS.map((perk) => (
                <li
                  key={perk}
                  className="flex items-start gap-3 text-sm text-white/80"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00f0ff]/15 border border-[#00f0ff]/40">
                    <Check className="h-3 w-3 text-[#00f0ff]" />
                  </span>
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 vice-glass rounded-2xl border border-white/10 p-4 flex items-start gap-3">
              <Users className="h-5 w-5 shrink-0 text-[#ff85c0] mt-0.5" />
              <div className="text-xs text-white/65 leading-relaxed">
                <strong className="text-white">Demo Preview Notice:</strong>{" "}
                Phase 2 validates your application locally in your browser so
                you can test the workflow. Submissions are{" "}
                <span className="text-[#00f0ff]">
                  not sent to a production database yet
                </span>
                .
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="vice-glass vice-border-glow rounded-3xl border border-white/15 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Rocket className="h-4 w-4 text-[#00f0ff]" />
                  <span className="font-display text-lg font-bold text-white">
                    Launch Crew Application
                  </span>
                </div>
                <span className="rounded-full border border-[#ff2e93]/40 bg-[#ff2e93]/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#ff85c0]">
                  Local Demo Form
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {status === "loading" && (
                  <LoadingState
                    title="Validating Launch Crew application..."
                    description="Running local form checks (no external network transmission in Phase 2)."
                  />
                )}

                {status === "error" && (
                  <ErrorState
                    title="Application incomplete"
                    message={errorMessage}
                    onDismiss={() => setStatus("idle")}
                  />
                )}

                {status === "success" && (
                  <SuccessState
                    title="Launch Crew Demo Application Recorded Locally"
                    badge="Demo Preview"
                    message={`Validated for ${role} on ${primaryPlatform}. Note: In Phase 2, applications are not sent to a production database yet, and your email was not stored.`}
                    onDismiss={() => setStatus("idle")}
                  />
                )}

                {demoSummary && status === "idle" && (
                  <div className="rounded-2xl border border-[#00f0ff]/30 bg-[#00f0ff]/5 px-4 py-3 text-xs text-white/75">
                    Previous local demo preview saved for{" "}
                    <span className="text-white font-semibold">
                      {demoSummary.role}
                    </span>{" "}
                    ({demoSummary.primaryPlatform}). Submit below to test again.
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="lc-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-white/65 mb-1.5"
                    >
                      Name / Channel
                    </label>
                    <input
                      id="lc-name"
                      type="text"
                      value={creatorName}
                      onChange={(e) => setCreatorName(e.target.value)}
                      placeholder="e.g. Alex Rivera"
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#00f0ff] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lc-handle"
                      className="block font-mono text-[11px] uppercase tracking-wider text-white/65 mb-1.5"
                    >
                      Creator Handle
                    </label>
                    <input
                      id="lc-handle"
                      type="text"
                      value={creatorHandle}
                      onChange={(e) => setCreatorHandle(e.target.value)}
                      placeholder="@alex_vice"
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#00f0ff] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="lc-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-white/65 mb-1.5"
                    >
                      Contact Email
                    </label>
                    <input
                      id="lc-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#00f0ff] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lc-role"
                      className="block font-mono text-[11px] uppercase tracking-wider text-white/65 mb-1.5"
                    >
                      Primary Role
                    </label>
                    <select
                      id="lc-role"
                      value={role}
                      onChange={(e) =>
                        setRole(e.target.value as LaunchCrewApplication["role"])
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#090912] px-3.5 py-2.5 text-sm text-white focus:border-[#00f0ff] focus:outline-none"
                    >
                      <option value="Streamer">Streamer</option>
                      <option value="Editor">Video Editor</option>
                      <option value="Viewer">Viewer / Curator</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="lc-platform"
                      className="block font-mono text-[11px] uppercase tracking-wider text-white/65 mb-1.5"
                    >
                      Main Platform
                    </label>
                    <select
                      id="lc-platform"
                      value={primaryPlatform}
                      onChange={(e) =>
                        setPrimaryPlatform(
                          e.target
                            .value as LaunchCrewApplication["primaryPlatform"]
                        )
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#090912] px-3.5 py-2.5 text-sm text-white focus:border-[#00f0ff] focus:outline-none"
                    >
                      <option value="Twitch">Twitch</option>
                      <option value="YouTube">YouTube</option>
                      <option value="Kick">Kick</option>
                      <option value="TikTok / Shorts">TikTok / Shorts</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="lc-hours"
                      className="block font-mono text-[11px] uppercase tracking-wider text-white/65 mb-1.5"
                    >
                      Weekly / Monthly Footage
                    </label>
                    <select
                      id="lc-hours"
                      value={monthlyHours}
                      onChange={(e) =>
                        setMonthlyHours(
                          e.target.value as LaunchCrewApplication["monthlyHours"]
                        )
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#090912] px-3.5 py-2.5 text-sm text-white focus:border-[#00f0ff] focus:outline-none"
                    >
                      <option value="1-10 hrs">1–10 hours / month</option>
                      <option value="10-30 hrs">10–30 hours / month</option>
                      <option value="30+ hrs">30+ hours / month</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lc-notes"
                    className="block font-mono text-[11px] uppercase tracking-wider text-white/65 mb-1.5"
                  >
                    What GTA VI moments do you want clipped most? (Optional)
                  </label>
                  <textarea
                    id="lc-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Heist escapes, funny RP dialogue, stunt fails, squad comms..."
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#00f0ff] focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/40 p-3.5 cursor-pointer hover:border-white/25 transition-colors">
                  <input
                    type="checkbox"
                    checked={agreedAuthorizedOnly}
                    onChange={(e) => setAgreedAuthorizedOnly(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#ff2e93]"
                  />
                  <span className="text-xs text-white/75 leading-relaxed">
                    I agree to upload and clip only gameplay footage I recorded
                    or hold explicit permission to use.
                  </span>
                </label>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-white/50">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#00f0ff]" />
                    Local preview form — no backend DB connected yet
                  </span>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff2e93] via-[#c026d3] to-[#7c3aed] px-6 py-3 text-sm font-bold text-white shadow-[0_0_25px_rgba(255,46,147,0.4)] transition-all hover:brightness-110 disabled:opacity-60"
                  >
                    {status === "loading"
                      ? "Validating..."
                      : "Apply to Launch Crew (Demo)"}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
