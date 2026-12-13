import { SawadShell } from "@/components/sawad/SawadShell";
import { HeroSection } from "@/components/sawad/HeroSection";
import { ProjectsSection } from "@/components/sawad/ProjectsSection";
import { ExperienceSection } from "@/components/sawad/ExperienceSection";
import { ToolsSection } from "@/components/sawad/ToolsSection";
import { BlogSection } from "@/components/sawad/BlogSection";
import { EducationSection } from "@/components/sawad/EducationSection";
import { ContactSection } from "@/components/sawad/ContactSection";

export default function HomePage() {
  return (
    <SawadShell>
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <ToolsSection />
      <BlogSection />
      <EducationSection />
      <ContactSection />
    </SawadShell>
  );
}
