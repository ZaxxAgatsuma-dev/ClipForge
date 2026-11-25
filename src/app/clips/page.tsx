import type { Metadata } from "next";
import { MyClipsView } from "@/components/clips/MyClipsView";

export const metadata: Metadata = {
  title: "My Clips — ClipForge",
  description:
    "Preview demonstration clips, test trim and format settings, and inspect the 3-download monthly Free quota UI.",
};

export default function ClipsPage() {
  return <MyClipsView />;
}
