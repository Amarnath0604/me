import type { Metadata } from "next";
import { SawadShell } from "@/components/sawad/SawadShell";
import { ExperienceSection } from "@/components/sawad/ExperienceSection";
import { ContactSection } from "@/components/sawad/ContactSection";

export const metadata: Metadata = {
  title: "Experience",
  description: "4.5+ years of frontend development experience at Humworld Services and ZED Digital.",
};

export default function ExperiencePage() {
  return (
    <SawadShell>
      <ExperienceSection isTopPage />
      <ContactSection />
    </SawadShell>
  );
}
