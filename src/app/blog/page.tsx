import type { Metadata } from "next";
import { SawadShell } from "@/components/sawad/SawadShell";
import { BlogSection } from "@/components/sawad/BlogSection";
import { ContactSection } from "@/components/sawad/ContactSection";

export const metadata: Metadata = {
  title: "Engineering Highlights",
  description: "Key engineering highlights, architecture migrations, and performance optimizations.",
};

export default function BlogPage() {
  return (
    <SawadShell>
      <BlogSection isTopPage />
      <ContactSection />
    </SawadShell>
  );
}
