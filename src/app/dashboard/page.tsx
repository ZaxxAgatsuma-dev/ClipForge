import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const metadata: Metadata = {
  title: "Studio Shell — ClipForge",
  description:
    "ClipForge Phase 1 dashboard UI shell for authorized gameplay uploads and monthly clip quotas.",
};

export default function DashboardPage() {
  return <DashboardShell />;
}
