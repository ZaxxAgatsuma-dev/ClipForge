"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Compass,
  Film,
  FolderOpen,
  LayoutDashboard,
  Menu,
  Settings,
  User,
  Video,
  X,
} from "lucide-react";
import { INITIAL_SHELL_QUOTA } from "@/lib/constants";
import {
  loadDemoQuotaSummary,
  loadProfilePreferences,
  subscribeClipForgeStorage,
} from "@/lib/api/client";

const STUDIO_NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/studio", label: "Clip Studio", icon: Video },
  { href: "/clips", label: "My Clips", icon: FolderOpen },
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
] as const;

const emptySubscribe = () => () => {};

export function StudioLayout({
  pageTitle,
  pageBadge = "Phase 2 UI",
  children,
}: {
  pageTitle: string;
  pageBadge?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Subscribe to localStorage updates cleanly without setState-in-effect
  const quotaJson = useSyncExternalStore(
    subscribeClipForgeStorage,
    () => JSON.stringify(loadDemoQuotaSummary()),
    () => JSON.stringify(INITIAL_SHELL_QUOTA)
  );
  const quota = isClient
    ? (JSON.parse(quotaJson) as typeof INITIAL_SHELL_QUOTA)
    : INITIAL_SHELL_QUOTA;

  const profileJson = useSyncExternalStore(
    subscribeClipForgeStorage,
    () => JSON.stringify(loadProfilePreferences()),
    () => ""
  );
  const displayName =
    isClient && profileJson
      ? (JSON.parse(profileJson) as { displayName?: string }).displayName ??
        "Vice Creator"
      : "Vice Creator";

  const usagePercent = Math.round(
    (quota.successfulDownloadsUsed / quota.monthlyDownloadLimit) * 100
  );

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  const SidebarContent = (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <p className="px-3 pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
          Workspace Navigation
        </p>
        {STUDIO_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileDrawerOpen(false)}
              className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                active
                  ? "bg-gradient-to-r from-[#ff2e93]/20 to-[#00f0ff]/10 border border-[#ff2e93]/45 text-white shadow-[0_0_20px_rgba(255,46,147,0.14)]"
                  : "text-white/65 hover:bg-white/5 hover:text-white border border-transparent"
              }`}
            >
              <Icon
                className={`h-4 w-4 ${
                  active ? "text-[#ff2e93]" : "text-white/50"
                }`}
              />
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* UI-Preview Monthly Quota Card */}
      <div className="rounded-2xl border border-white/10 bg-black/45 p-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono uppercase text-white/55">
            Free Quota (Preview)
          </span>
          <span className="font-mono text-[#00f0ff]">
            {quota.remainingDownloads} / {quota.monthlyDownloadLimit} left
          </span>
        </div>
        <div className="mt-2.5 h-2 w-full rounded-full bg-white/10 overflow-hidden">
          <div
            style={{ width: `${usagePercent}%` }}
            className="h-full rounded-full bg-gradient-to-r from-[#ff2e93] to-[#00f0ff] transition-all duration-300"
          />
        </div>
        <p className="mt-2.5 text-[11px] text-white/55 leading-relaxed">
          <span className="text-white font-medium">
            3 successful downloads
          </span>{" "}
          per calendar month on Free. UI-level preview only until server
          enforcement is built.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-3.5 text-[11px] text-white/55 leading-relaxed">
        <div className="flex items-center gap-1.5 font-mono uppercase text-[#ff85c0] mb-1">
          <Film className="h-3.5 w-3.5" />
          Backend Status
        </div>
        Python + FFmpeg processing &amp; user auth are planned for upcoming
        phases.
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#040407] text-[#f5f3ff] relative overflow-x-hidden">
      {/* Subtle Ambient Vice Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,46,147,0.12),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(0,240,255,0.09),transparent_45%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        {/* Top Studio Bar */}
        <header className="vice-glass rounded-2xl border border-white/10 px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen((prev) => !prev)}
              aria-label="Toggle studio navigation"
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 hover:text-white"
            >
              {mobileDrawerOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 hover:text-white hover:border-white/25 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Landing Page</span>
            </Link>

            <div className="flex items-center gap-2.5">
              <Link
                href="/dashboard"
                className="font-display text-lg font-extrabold tracking-tight text-white"
              >
                CLIP<span className="text-[#ff2e93]">FORGE</span>
              </Link>
              <span className="hidden sm:inline text-white/25">/</span>
              <span className="hidden sm:inline text-sm font-semibold text-white/85">
                {pageTitle}
              </span>
              <span className="rounded-md border border-[#00f0ff]/35 bg-[#00f0ff]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#00f0ff]">
                {pageBadge}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/studio"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#ff2e93] to-[#7c3aed] px-3.5 py-1.5 text-xs font-bold text-white shadow-[0_0_20px_rgba(255,46,147,0.35)] hover:brightness-110 transition-all"
            >
              <Video className="h-3.5 w-3.5" />
              New Clip Session
            </Link>

            <Link
              href="/profile"
              title="Open Creator Profile"
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 pr-3 pl-1 py-1 hover:border-white/30 transition-colors"
            >
              <div className="h-7 w-7 rounded-full bg-gradient-to-br from-[#ff2e93] to-[#00f0ff] p-[1.5px]">
                <div className="h-full w-full rounded-full bg-[#07070d] flex items-center justify-center font-mono text-[10px] font-bold text-white">
                  {initials || "CF"}
                </div>
              </div>
              <span className="hidden md:inline text-xs font-medium text-white/80 max-w-[130px] truncate">
                {displayName}
              </span>
            </Link>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileDrawerOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden mt-3"
            >
              <div className="vice-glass rounded-2xl border border-white/10 p-4">
                {SidebarContent}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Studio Two-Column Grid */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12 items-start">
          <aside className="hidden lg:block lg:col-span-3 vice-glass rounded-3xl border border-white/10 p-4 sticky top-6">
            {SidebarContent}
          </aside>

          <main className="lg:col-span-9 min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
