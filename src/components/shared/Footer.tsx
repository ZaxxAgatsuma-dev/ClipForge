import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#040407]/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-3 items-start">
          <div>
            <p className="font-display text-xl font-extrabold tracking-tight text-white">
              CLIP<span className="text-[#ff2e93]">FORGE</span>
            </p>
            <p className="mt-2 max-w-xs text-sm text-white/60 leading-relaxed">
              Cinematic AI gameplay clipping built for GTA VI streamers,
              creators, and editors. Original Vice-night visual identity.
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm text-white/65">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00f0ff]">
              Navigation
            </span>
            <Link href="/#how-it-works" className="hover:text-white transition-colors">
              How It Works
            </Link>
            <Link href="/#clip-showcase" className="hover:text-white transition-colors">
              Clip Preview Showcase
            </Link>
            <Link href="/#pricing" className="hover:text-white transition-colors">
              Pricing &amp; Free Quota
            </Link>
            <Link href="/#launch-crew" className="hover:text-white transition-colors">
              Launch Crew Programme
            </Link>
            <Link href="/discover" className="hover:text-white transition-colors">
              Discover Clips &amp; Creators
            </Link>
            <Link href="/dashboard" className="hover:text-white transition-colors">
              Dashboard &amp; Studio
            </Link>
          </div>

          <div className="vice-glass rounded-2xl border border-white/10 p-4">
            <div className="flex items-center gap-2 text-[#00f0ff] text-xs font-mono uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4" />
              Authorized Footage Only
            </div>
            <p className="mt-2 text-xs text-white/60 leading-relaxed">
              ClipForge only processes recordings you own or have explicit
              permission to use. No DRM bypass or unauthorized scraping.
              Not affiliated with or endorsed by Rockstar Games.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>&copy; 2026 ClipForge. Phase 1 Milestone — UI &amp; Architecture Foundation.</p>
          <p className="font-mono text-[11px] text-white/50">
            Next.js &bull; TypeScript &bull; Tailwind &bull; Framer Motion &bull; Python + FFmpeg Ready
          </p>
        </div>
      </div>
    </footer>
  );
}
