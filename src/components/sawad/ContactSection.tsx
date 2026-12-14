"use client";

import React from "react";
import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";
import { SAWAD_DATA } from "@/data/sawad";
import { SectionReveal, SectionHeading } from "./MotionPrimitives";

export function ContactSection() {
  return (
    <SectionReveal
      id="contact"
      className="w-full flex flex-col items-start gap-[28px] pt-[80px] min-[810px]:pt-[90px] min-[1080px]:pt-[120px]"
    >
      <div className="w-full flex flex-col gap-3">
        <SectionHeading
          as="h2"
          top={SAWAD_DATA.contact.headingTop}
          muted={SAWAD_DATA.contact.headingMuted}
        />
        <p className="text-[16px] leading-[150%] text-[#998f8f] text-center min-[1080px]:text-left max-w-[520px]">
          Open to frontend engineering opportunities and collaborative React.js / TypeScript projects. Feel free to reach out directly.
        </p>
      </div>

      <div className="w-full grid grid-cols-1 min-[810px]:grid-cols-2 gap-3">
        <a
          href={`mailto:${SAWAD_DATA.profile.email}`}
          className="group flex items-center justify-between gap-3 rounded-[14px] border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05] hover:border-[#f46c38]/50 p-4 transition-all duration-200"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-[8px] bg-[#f46c38]/15 text-[#f46c38] flex items-center justify-center flex-none">
              <Mail className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[12px] uppercase tracking-wider text-[#998f8f]">Email</p>
              <p className="text-[14px] font-medium text-white truncate">
                {SAWAD_DATA.profile.email}
              </p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#f46c38] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-none" />
        </a>

        <a
          href={`tel:${SAWAD_DATA.profile.phone.replace(/\s+/g, "")}`}
          className="group flex items-center justify-between gap-3 rounded-[14px] border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05] hover:border-[#c5ff41]/50 p-4 transition-all duration-200"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-[8px] bg-[#c5ff41]/15 text-[#c5ff41] flex items-center justify-center flex-none">
              <Phone className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[12px] uppercase tracking-wider text-[#998f8f]">Phone</p>
              <p className="text-[14px] font-medium text-white truncate">
                {SAWAD_DATA.profile.phone}
              </p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#c5ff41] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-none" />
        </a>

        <a
          href={SAWAD_DATA.footer.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-3 rounded-[14px] border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 p-4 transition-all duration-200"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-[8px] bg-white/[0.08] text-white flex items-center justify-center flex-none">
              <Linkedin className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[12px] uppercase tracking-wider text-[#998f8f]">LinkedIn</p>
              <p className="text-[14px] font-medium text-white truncate">
                /in/amarnath9451
              </p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#f46c38] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-none" />
        </a>

        <a
          href={SAWAD_DATA.footer.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-3 rounded-[14px] border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 p-4 transition-all duration-200"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-[8px] bg-white/[0.08] text-white flex items-center justify-center flex-none">
              <Github className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[12px] uppercase tracking-wider text-[#998f8f]">GitHub</p>
              <p className="text-[14px] font-medium text-white truncate">
                /Amarnath0604
              </p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#f46c38] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-none" />
        </a>
      </div>
    </SectionReveal>
  );
}
