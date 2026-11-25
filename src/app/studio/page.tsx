import type { Metadata } from "next";
import { ClipStudioView } from "@/components/studio/ClipStudioView";

export const metadata: Metadata = {
  title: "Clip Studio — ClipForge",
  description:
    "Upload authorized local gameplay recordings with browser video preview or stage permitted VOD URLs.",
};

export default function StudioPage() {
  return <ClipStudioView />;
}
