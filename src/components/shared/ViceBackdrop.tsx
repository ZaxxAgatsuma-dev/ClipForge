"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function ViceBackdrop() {
  const { scrollYProgress } = useScroll();
  const sunY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const skylineY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const palmY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const gridOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.42, 0.2, 0.14]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#040407]"
    >
      {/* Deep Vice Night Sky Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(168,85,247,0.16),_transparent_55%),radial-gradient(ellipse_at_80%_20%,_rgba(255,46,147,0.15),_transparent_45%),radial-gradient(ellipse_at_20%_80%,_rgba(0,240,255,0.10),_transparent_50%)]" />

      {/* Parallax Horizon Neon Orb */}
      <motion.div
        style={{ y: sunY }}
        className="absolute left-1/2 top-[16vh] -translate-x-1/2 h-[420px] w-[420px] sm:h-[560px] sm:w-[560px] rounded-full opacity-35 blur-[90px] bg-[conic-gradient(from_180deg_at_50%_50%,#ff2e93_0deg,#a855f7_130deg,#00f0ff_250deg,#ff7b54_360deg)]"
      />

      {/* Parallax Original Coastal Skyline Silhouette */}
      <motion.svg
        style={{ y: skylineY }}
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="absolute bottom-[18vh] left-0 w-full h-[220px] sm:h-[300px] opacity-35"
      >
        <defs>
          <linearGradient id="skylineFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#120d24" />
            <stop offset="100%" stopColor="#040407" />
          </linearGradient>
          <linearGradient id="skylineRim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#ff2e93" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <path
          d="M0 360 L0 250 L45 250 L45 190 L95 190 L95 235 L130 235 L130 145 L175 145 L175 215 L220 215 L220 110 L265 110 L265 205 L315 205 L315 160 L360 160 L360 245 L425 245 L425 130 L470 115 L515 130 L515 225 L575 225 L575 170 L640 170 L640 250 L720 250 L720 120 L775 120 L775 195 L830 195 L830 140 L895 140 L895 235 L955 235 L955 95 L1010 95 L1010 210 L1075 210 L1075 160 L1140 160 L1140 240 L1210 240 L1210 135 L1265 135 L1265 215 L1335 215 L1335 175 L1390 175 L1390 255 L1440 255 L1440 360 Z"
          fill="url(#skylineFill)"
          stroke="url(#skylineRim)"
          strokeWidth="1.5"
        />
        {/* Tiny distant neon window accents */}
        <rect x="235" y="132" width="14" height="3" fill="#ff2e93" opacity="0.7" />
        <rect x="448" y="146" width="44" height="3" fill="#00f0ff" opacity="0.7" />
        <rect x="742" y="145" width="16" height="3" fill="#00f0ff" opacity="0.6" />
        <rect x="975" y="118" width="18" height="3" fill="#ff2e93" opacity="0.8" />
        <rect x="1226" y="158" width="24" height="3" fill="#a855f7" opacity="0.7" />
      </motion.svg>

      {/* Parallax Foreground Palm Silhouettes */}
      <motion.svg
        style={{ y: palmY }}
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-[260px] opacity-40"
      >
        {/* Left Palm */}
        <path
          d="M78 400 Q92 275 125 185"
          stroke="#06060b"
          strokeWidth="10"
          fill="none"
        />
        <path
          d="M125 185 C85 155, 45 162, 18 188 C52 178, 86 178, 125 185 Z"
          fill="#07070d"
        />
        <path
          d="M125 185 C98 135, 65 122, 34 134 C68 142, 98 158, 125 185 Z"
          fill="#07070d"
        />
        <path
          d="M125 185 C155 140, 195 140, 224 166 C188 158, 156 164, 125 185 Z"
          fill="#07070d"
        />
        <path
          d="M125 185 C158 175, 198 192, 218 220 C186 202, 155 192, 125 185 Z"
          fill="#07070d"
        />

        {/* Right Palm */}
        <path
          d="M1355 400 Q1335 265 1300 175"
          stroke="#06060b"
          strokeWidth="11"
          fill="none"
        />
        <path
          d="M1300 175 C1255 150, 1215 160, 1188 188 C1226 176, 1262 174, 1300 175 Z"
          fill="#07070d"
        />
        <path
          d="M1300 175 C1274 126, 1244 114, 1214 124 C1248 134, 1276 150, 1300 175 Z"
          fill="#07070d"
        />
        <path
          d="M1300 175 C1340 132, 1384 138, 1412 164 C1376 154, 1338 158, 1300 175 Z"
          fill="#07070d"
        />
      </motion.svg>

      {/* Perspective Highway Grid near Bottom Horizon */}
      <motion.div
        style={{ opacity: gridOpacity }}
        className="absolute inset-x-0 bottom-0 h-[36vh] [perspective:700px]"
      >
        <div className="vice-grid h-full w-full origin-bottom [transform:rotateX(66deg)_scale(1.6)] [mask-image:linear-gradient(to_top,black_10%,transparent_85%)]" />
      </motion.div>

      {/* Subtle Film Grain + Dark Vignette */}
      <div className="vice-grain absolute inset-0 opacity-45" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(4,4,7,0.88)_100%)]" />
    </div>
  );
}
