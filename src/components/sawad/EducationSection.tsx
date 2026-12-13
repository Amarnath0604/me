"use client";

import React from "react";
import { Calendar, GraduationCap } from "lucide-react";
import { SAWAD_DATA } from "@/data/sawad";
import { SectionReveal, SectionHeading } from "./MotionPrimitives";

export function EducationSection({ isTopPage = false }: { isTopPage?: boolean }) {
  return (
    <SectionReveal
      id="education"
      className={`w-full flex flex-col items-center gap-[32px] ${
        isTopPage
          ? "pt-0"
          : "pt-[80px] min-[810px]:pt-[90px] min-[1080px]:pt-[120px]"
      }`}
    >
      <div className="w-full">
        <SectionHeading
          as={isTopPage ? "h1" : "h2"}
          top={SAWAD_DATA.education.headingTop}
          muted={SAWAD_DATA.education.headingMuted}
        />
      </div>

      <div className="w-full">
        <div className="relative ml-[18px] border-l-2 border-white/15 pl-7 sm:pl-9 space-y-8">
          {SAWAD_DATA.education.items.map((edu) => (
            <div key={edu.school + edu.degree} className="relative group">
              <div className="absolute -left-[47px] sm:-left-[55px] top-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#c5ff41] bg-[#151312] text-[#c5ff41] shadow-[0_0_0_4px_#151312] transition-all duration-300 group-hover:scale-110">
                <GraduationCap className="h-4 w-4" strokeWidth={2} />
              </div>

              <div className="rounded-[16px] p-4 sm:p-5 -mt-1 border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-200">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[18px] min-[810px]:text-[22px] font-semibold leading-[125%] text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-[15px] text-[#998f8f]">{edu.school}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#c5ff41]/15 border border-[#c5ff41]/30 px-3 py-1 text-[12px] font-semibold text-[#c5ff41]">
                      {edu.score}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/[0.08] px-3 py-1 text-[13px] text-[#998f8f]">
                      <Calendar className="h-3.5 w-3.5 text-[#f46c38]" />
                      <span>{edu.period}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}
