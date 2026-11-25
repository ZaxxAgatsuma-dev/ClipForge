import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "ClipForge — AI Gameplay Clipping Studio",
  description:
    "Turn long authorized GTA VI gameplay recordings into cinematic 9:16 and 16:9 highlight clips with AI detection and animated captions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable} dark h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#040407] text-[#f5f3ff] selection:bg-[#ff2e93]/35 selection:text-white flex flex-col overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
