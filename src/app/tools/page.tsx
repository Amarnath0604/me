import type { Metadata } from "next";
import { SawadShell } from "@/components/sawad/SawadShell";
import { ToolsSection } from "@/components/sawad/ToolsSection";
import { ContactSection } from "@/components/sawad/ContactSection";

export const metadata: Metadata = {
  title: "Skills & Tools",
  description: "Technical skills, frontend frameworks, and developer tools.",
};

export default function ToolsPage() {
  return (
    <SawadShell>
      <ToolsSection isTopPage />
      <ContactSection />
    </SawadShell>
  );
}
