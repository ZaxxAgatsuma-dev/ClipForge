import type { Metadata } from "next";
import { ViceBackdrop } from "@/components/shared/ViceBackdrop";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { DiscoverView } from "@/components/discover/DiscoverView";

export const metadata: Metadata = {
  title: "Discover — ClipForge",
  description:
    "Browse demonstration GTA VI clips and featured Vice creators in 9:16 and 16:9 formats.",
};

export default function DiscoverPage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <ViceBackdrop />
      <Navbar />
      <main className="relative z-10 flex-1">
        <DiscoverView />
      </main>
      <Footer />
    </div>
  );
}
