import type { Metadata } from "next";
import { ProfileView } from "@/components/account/ProfileView";

export const metadata: Metadata = {
  title: "Profile — ClipForge",
  description: "Manage local creator profile preferences in ClipForge.",
};

export default function ProfilePage() {
  return <ProfileView />;
}
