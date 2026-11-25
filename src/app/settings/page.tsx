import type { Metadata } from "next";
import { SettingsView } from "@/components/account/SettingsView";

export const metadata: Metadata = {
  title: "Settings — ClipForge",
  description: "Configure default ClipForge studio preferences and inspect UI quota status.",
};

export default function SettingsPage() {
  return <SettingsView />;
}
