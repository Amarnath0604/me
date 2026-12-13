import type { Metadata } from "next";
import { SawadShell } from "@/components/sawad/SawadShell";
import { ProjectsSection } from "@/components/sawad/ProjectsSection";
import { ContactSection } from "@/components/sawad/ContactSection";

export const metadata: Metadata = {
  title: "Projects",
  description: "Key web applications and frontend systems built by Amanalingeswaran R.",
};

export default function ProjectsPage() {
  return (
    <SawadShell>
      <ProjectsSection isTopPage />
      <ContactSection />
    </SawadShell>
  );
}
