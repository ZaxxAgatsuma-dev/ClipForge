# ClipForge 🎬

**AI-powered GTA VI gameplay clipping platform**

> An immersive, cinematic platform that helps GTA VI content creators turn long gameplay recordings into short-form highlight clips.

---

## 🚀 Quick Start

> **Prerequisites:** Node.js 20+ installed. On Windows, use `npm.cmd` instead of `npm`.

```powershell
# 1. Navigate to the project directory
cd "C:\Users\user\Documents\ClipForge"

# 2. Install dependencies (run once)
npm.cmd install

# 3. Start the development server
npm.cmd run dev
```

Then open **http://localhost:3000** in your browser.

---

## 📋 Available Routes

### Public Pages (no sign-in required)

| Route | Page | Description |
|-------|------|-------------|
| `/` | Landing Page | Cinematic GTA VI-inspired homepage with all marketing sections |
| `/discover` | Discover Hub | Browse demonstration clips and featured Vice creators |

### App Pages (authenticated in future; currently open during development)

| Route | Page | Description |
|-------|------|-------------|
| `/dashboard` | Dashboard | Overview of your quota, submission drafts, and quick-access cards |
| `/studio` | Clip Studio | Upload local footage or submit a permitted VOD URL for processing |
| `/clips` | My Clips | Preview, trim, caption, and download your demonstration clips |
| `/profile` | Creator Profile | Edit your display name, handle, role, platform, and bio |
| `/settings` | Settings | Adjust clip defaults and view/reset your quota |

---

## 🏗️ Landing Page Sections

The homepage (`/`) contains these sections in order:

1. **Hero** — Cinematic full-screen intro with animated headline and CTA
2. **How It Works** — 3-step explainer (Upload → AI Analysis → Export)
3. **AI Highlight Detection** — Feature showcase for the upcoming AI engine
4. **Clip Preview Showcase** — Visual demo of 9:16 and 16:9 output formats
5. **Features** — Full platform feature grid
6. **Pricing** — Free (3 downloads/month) and Pro plans
7. **Launch Crew** — Waitlist / early-access application form
8. **Final CTA** — Conversion section with join link

---

## 🎨 Design System

The platform uses a **Vice Night** visual identity:

| Token | Value | Usage |
|-------|-------|-------|
| Background | `#040407` | Base background |
| Neon Pink | `#ff2e93` | Primary accent, CTAs |
| Cyan | `#00f0ff` | Secondary accent, info |
| Purple | `#a855f7` | Tertiary accent, gradients |
| Glass | `vice-glass` CSS class | Glassmorphism panels |
| Grid | `vice-grid` CSS class | Neon grid overlay |

Fonts: **Syne** (display), **Plus Jakarta Sans** (body), **JetBrains Mono** (mono labels)

---

## ⚙️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16.4.6 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion 14 |
| Icons | Lucide React 1.80 |
| State (local) | `useSyncExternalStore` + localStorage |
| Backend | ⏳ Python + FFmpeg (Phase 3 — not built yet) |
| Auth | ⏳ Planned (Phase 3) |
| Payments | ⏳ Planned (Phase 4) |

---

## 📦 Project Structure

```
ClipForge/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Landing page (/)
│   │   ├── discover/page.tsx   # Discover Hub (/discover)
│   │   ├── dashboard/page.tsx  # Dashboard (/dashboard)
│   │   ├── studio/page.tsx     # Clip Studio (/studio)
│   │   ├── clips/page.tsx      # My Clips (/clips)
│   │   ├── profile/page.tsx    # Creator Profile (/profile)
│   │   ├── settings/page.tsx   # Settings (/settings)
│   │   ├── layout.tsx          # Root layout (fonts, metadata)
│   │   └── globals.css         # Global styles & Vice Night utilities
│   ├── components/
│   │   ├── shared/             # Navbar, Footer, ViceBackdrop, StateFeedback
│   │   ├── landing/            # All 8 landing page sections
│   │   ├── studio/             # StudioLayout, ClipStudioView
│   │   ├── dashboard/          # DashboardShell
│   │   ├── clips/              # MyClipsView
│   │   ├── discover/           # DiscoverView
│   │   └── account/            # ProfileView, SettingsView
│   ├── lib/
│   │   ├── constants.ts        # Demo data, plan definitions, caption styles
│   │   └── api/client.ts       # localStorage helpers & storage event bus
│   └── types/
│       └── clipforge.ts        # All TypeScript types
├── public/                     # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

---

## 🔒 What's Real vs. Demonstration

### ✅ Real (works now)
- Local video file drag-and-drop with browser-side validation (file type, size, codec check)
- Browser `<video>` preview of locally uploaded files (`URL.createObjectURL`)
- Video metadata reading (resolution, duration via `onLoadedMetadata`)
- VOD URL format validation (checks for permitted platform URL patterns)
- Clip quota tracking (3 downloads/month) stored in localStorage — **UI preview only**
- Submission drafts saved to localStorage
- Display preferences (profile, studio settings) saved to localStorage
- Launch Crew application form with local demo state
- Filter, search, and sorting in Discover and My Clips
- Trim range sliders and caption style selection in My Clips

### ⚠️ Demonstration (clearly labelled in UI)
- Sample clips in My Clips — labelled "Demo Clip"
- Creator cards and clip feed in Discover — labelled "Demonstration Content"
- Download button — shows quota count decrement (UI only, no real file is exported)

### ⏳ Not Yet Built (Phase 3+)
- Real authentication (sign-up, login, sessions)
- Python + FFmpeg AI highlight detection engine
- Real video processing, rendering, and export
- Cloud storage for uploaded videos and clips
- Server-side quota enforcement
- Payment processing (Stripe or similar)
- Real VOD ingestion from authorized sources
- Database (PostgreSQL or Supabase)

---

## 🎮 Free Plan Rules

The **Free Plan** allows exactly **3 successful downloads** per calendar month.

- This counter is tracked in `localStorage` for the UI preview.
- It resets at the start of each new calendar month.
- It is **not** server-side enforced yet — that requires Phase 3 backend.
- The counter increments only on the Download button press in My Clips, not on previews.

---

## 🛠️ Development Commands

```powershell
# Start dev server
npm.cmd run dev

# Type-check the project
npm.cmd run build

# Lint the source
npm.cmd run lint
```

> **Windows Note:** Use `npm.cmd` instead of `npm` due to PowerShell execution policy restrictions on `.ps1` scripts.

---

## 📍 Phase Roadmap

| Phase | Status | Description |
|-------|--------|-------------|
| Phase 1 | ✅ Complete | Project setup, cinematic landing page, dashboard shell |
| Phase 2 | ✅ Complete | All 7 routes, Clip Studio, My Clips, Discover, Profile, Settings, Launch Crew |
| Phase 3 | ⏳ Planned | Python backend, FFmpeg processing, real AI highlight detection |
| Phase 4 | ⏳ Planned | Authentication, user accounts, database |
| Phase 5 | ⏳ Planned | Payments, real quota enforcement, production deployment |

---

## ⚠️ Legal & Content Policy

- ClipForge only processes videos that users **own or have explicit permission to use**.
- No DRM circumvention tools are implemented.
- No unauthorized scraping of video platforms.
- Rockstar Games, GTA VI, and related trademarks are property of their respective owners.
- ClipForge is an independent tool and is **not affiliated with Rockstar Games**.
- All design is original — no copyrighted promotional artwork is used.

---

*Built with ❤️ using Next.js, TypeScript, Tailwind CSS, and Framer Motion.*
