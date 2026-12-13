"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SAWAD_DATA } from "@/data/sawad";
import { SectionReveal, SectionHeading } from "./MotionPrimitives";

export function ProjectsSection({ isTopPage = false }: { isTopPage?: boolean }) {
  return (
    <SectionReveal
      id="projects"
      className={`w-full flex flex-col items-center gap-[20px] ${
        isTopPage
          ? "pt-0"
          : "pt-[80px] min-[810px]:pt-[90px] min-[1080px]:pt-[120px]"
      }`}
    >
      <div className="w-full">
        <SectionHeading
          as={isTopPage ? "h1" : "h2"}
          top={SAWAD_DATA.projects.headingTop}
          muted={SAWAD_DATA.projects.headingMuted}
        />
      </div>

      <div className="w-full flex flex-col">
        {SAWAD_DATA.projects.items.map((project) => (
          <Link
            key={project.title}
            href={project.href}
            className="group relative w-full flex items-center justify-between px-[8px] py-[20px] min-[810px]:px-[16px] rounded-[16px] hover:bg-white/[0.03] transition-colors duration-200"
          >
            <div className="flex items-center gap-[12px] min-[810px]:gap-[20px] flex-1 min-w-0">
              <div
                className={`w-[90px] h-[93px] min-[810px]:w-[130px] min-[810px]:h-[135px] rounded-[8px] overflow-hidden flex-none flex flex-col items-center justify-center border border-white/10 group-hover:scale-[1.03] transition-transform duration-300 ${
                  project.accent === "orange"
                    ? "bg-gradient-to-br from-[#f46c38]/25 via-[#1d1917] to-[#151312]"
                    : "bg-gradient-to-br from-[#c5ff41]/25 via-[#1a1c17] to-[#151312]"
                }`}
              >
                <span
                  className={`text-[18px] min-[810px]:text-[22px] font-bold tracking-wider ${
                    project.accent === "orange"
                      ? "text-[#f46c38]"
                      : "text-[#c5ff41]"
                  }`}
                >
                  {project.badge}
                </span>
                <span className="mt-1 text-[10px] text-white/50 uppercase tracking-widest">
                  {project.period.split(" - ")[0]}
                </span>
              </div>

              <div className="flex flex-col items-start justify-center gap-[4px] flex-1 min-w-0 max-w-[440px] pr-6">
                <h3 className="text-[18px] min-[810px]:text-[20px] min-[1080px]:text-[24px] font-semibold leading-[120%] text-white">
                  {project.title}
                </h3>
                <p className="text-[14px] min-[810px]:text-[15px] leading-[140%] text-[#998f8f]">
                  {project.subtitle}
                </p>
              </div>
            </div>

            <span
              aria-hidden="true"
              className="hidden min-[810px]:flex items-center justify-center w-[20px] h-[20px] text-[#f46c38] absolute top-[36px] right-[16px] group-hover:top-[24px] group-hover:right-[6px] transition-all duration-200"
            >
              <ArrowUpRight className="w-[20px] h-[20px]" strokeWidth={2} />
            </span>
          </Link>
        ))}
      </div>
    </SectionReveal>
  );
}
