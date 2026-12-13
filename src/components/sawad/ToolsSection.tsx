"use client";

import React from "react";
import { SAWAD_DATA } from "@/data/sawad";
import { SectionReveal, SectionHeading } from "./MotionPrimitives";

export function ToolsSection({ isTopPage = false }: { isTopPage?: boolean }) {
  return (
    <SectionReveal
      id="tools"
      className={`w-full flex flex-col items-center gap-[20px] ${
        isTopPage
          ? "pt-0"
          : "pt-[80px] min-[810px]:pt-[90px] min-[1080px]:pt-[120px]"
      }`}
    >
      <div className="w-full">
        <SectionHeading
          as={isTopPage ? "h1" : "h2"}
          top={SAWAD_DATA.tools.headingTop}
          muted={SAWAD_DATA.tools.headingMuted}
        />
      </div>

      <div className="w-full grid grid-cols-1 min-[810px]:grid-cols-3 min-[1080px]:grid-cols-2 gap-[10px]">
        {SAWAD_DATA.tools.items.map((tool) => (
          <div
            key={tool.name}
            className="group w-full p-[16px] rounded-[8px] flex items-center justify-start gap-[16px] hover:bg-white/[0.03] transition-colors duration-200"
          >
            <div className="w-[60px] h-[60px] rounded-[8px] overflow-hidden flex-none bg-white/[0.06] border border-white/[0.08] flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
              <span
                className="text-[18px] font-bold tracking-tight"
                style={{ color: tool.accent }}
              >
                {tool.shortCode}
              </span>
            </div>

            <div className="flex flex-col items-start justify-center gap-[4px] flex-1 min-w-0">
              <h3 className="text-[20px] min-[1080px]:text-[22px] font-semibold leading-[120%] text-white truncate w-full">
                {tool.name}
              </h3>
              <p className="text-[14px] min-[1080px]:text-[15px] leading-[140%] text-[#998f8f] truncate w-full">
                {tool.category}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SectionReveal>
  );
}
