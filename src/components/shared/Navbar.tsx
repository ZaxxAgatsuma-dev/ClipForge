"use client";

import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Showcase", href: "/#clip-showcase" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Launch Crew", href: "/#launch-crew" },
  { label: "Discover", href: "/discover" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Scroll progress neon hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#00f0ff] via-[#ff2e93] to-[#a855f7]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3">
        <nav className="vice-glass rounded-2xl border border-white/10 px-4 sm:px-6 py-3 flex items-center justify-between shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
          {/* Original ClipForge Brand Mark */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff2e93] via-[#a855f7] to-[#00f0ff] p-[1.5px] transition-transform duration-300 group-hover:scale-105">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#07070d]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="url(#cf-grad)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <defs>
                    <linearGradient id="cf-grad" x1="0" y1="0" x2="24" y2="24">
                      <stop offset="0%" stopColor="#00f0ff" />
                      <stop offset="100%" stopColor="#ff2e93" />
                    </linearGradient>
                  </defs>
                  <polygon points="5 3 19 12 5 21 5 3" />
                  <line x1="19" y1="4" x2="19" y2="20" />
                </svg>
              </div>
            </div>
            <div>
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                CLIP<span className="text-[#ff2e93]">FORGE</span>
              </span>
              <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.22em] text-[#00f0ff]/80">
                Vice AI Clip Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-white/75">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative py-1 transition-colors hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-[#ff2e93] after:to-[#00f0ff] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#ff2e93] via-[#c026d3] to-[#7c3aed] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,46,147,0.45)] transition-all duration-300 hover:shadow-[0_0_32px_rgba(0,240,255,0.55)] hover:brightness-110"
            >
              Studio Shell
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 hover:text-white"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-2 vice-glass rounded-2xl border border-white/10 p-4 flex flex-col gap-3"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-white/80 hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </div>
    </header>
  );
}
