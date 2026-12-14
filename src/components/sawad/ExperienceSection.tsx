"use client";

import React from "react";
import { ArrowUpRight, Building2, Calendar } from "lucide-react";
import { SAWAD_DATA } from "@/data/sawad";
import { SectionReveal, SectionHeading } from "./MotionPrimitives";

const METRIC_REGEX = /(\b\d+(?:\.\d+)?[%+]|\b2FA\b)/g;

function HighlightedText({ text }: { text: string }) {
  const parts = text.split(METRIC_REGEX);
  return (
    <>
      {parts.map((part, idx) =>
        idx % 2 === 1 ? (
          <span
            key={idx}
            className="inline-block font-semibold text-[#c5ff41] bg-[#c5ff41]/10 border border-[#c5ff41]/25 rounded-[5px] px-1.5 py-0.2 mx-0.5 tabular-nums"
          >
            {part}
          </span>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export function ExperienceSection({ isTopPage = false }: { isTopPage?: boolean }) {
  return (
    <SectionReveal
      id="experience"
      className={`w-full flex flex-col items-center gap-[32px] ${
        isTopPage
          ? "pt-0"
          : "pt-[80px] min-[810px]:pt-[90px] min-[1080px]:pt-[120px]"
      }`}
    >
      <div className="w-full">
        <SectionHeading
          as={isTopPage ? "h1" : "h2"}
          top={SAWAD_DATA.experience.headingTop}
          muted={SAWAD_DATA.experience.headingMuted}
        />
      </div>

      {/* Timeline 02 layout styled with Sawad UI color tokens */}
      <div className="w-full">
        <div className="relative ml-[18px] border-l-2 border-white/15 pl-7 sm:pl-9 space-y-8">
          {SAWAD_DATA.experience.items.map((job, index) => {
            const isCurrent = index === 0;
            return (
              <div key={`${job.company}-${job.role}`} className="relative group">
                {/* Timeline Icon Node */}
                <div
                  className={`absolute -left-[47px] sm:-left-[55px] top-1 flex h-9 w-9 items-center justify-center rounded-full border-2 bg-[#151312] shadow-[0_0_0_4px_#151312] transition-all duration-300 group-hover:scale-110 ${
                    isCurrent
                      ? "border-[#f46c38] text-[#f46c38]"
                      : "border-white/20 text-[#c5ff41] group-hover:border-[#f46c38] group-hover:text-[#f46c38]"
                  }`}
                >
                  <Building2 className="h-4 w-4" strokeWidth={2} />
                </div>

                {/* Timeline Card Content */}
                <a
                  href={job.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-[16px] p-4 sm:p-5 -mt-1 border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-200"
                >
                  <div className="flex flex-col gap-3.5">
                    {/* Header: Company & Period */}
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-[18px] min-[810px]:text-[22px] font-semibold leading-[120%] text-white">
                            {job.company}
                          </h3>
                          <ArrowUpRight
                            className="h-4 w-4 text-[#f46c38] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200"
                            strokeWidth={2}
                          />
                        </div>
                        <span className="text-[15px] font-medium text-[#f46c38]">
                          {job.role}
                        </span>
                      </div>

                      <div className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/[0.08] px-3 py-1 text-[13px] text-[#998f8f]">
                        <Calendar className="h-3.5 w-3.5 text-[#f46c38]" />
                        <span>{job.period}</span>
                      </div>
                    </div>

                    {/* Highlighted Impact Numbers */}
                    {job.metrics && job.metrics.length > 0 && (
                      <div className="grid grid-cols-3 gap-2 pt-0.5">
                        {job.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-[10px] bg-white/[0.03] border border-white/[0.07] px-3 py-2 flex flex-col"
                          >
                            <span className="text-[18px] sm:text-[20px] font-bold leading-tight text-[#c5ff41] tabular-nums">
                              {metric.value}
                            </span>
                            <span className="text-[11px] text-[#998f8f] leading-snug mt-0.5">
                              {metric.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Summary & Highlights with inline metric highlights */}
                    <p className="text-[14px] min-[810px]:text-[15px] leading-[150%] text-[#998f8f]">
                      {job.description}
                    </p>

                    <ul className="list-disc pl-4 space-y-1.5 text-[13px] min-[810px]:text-[14px] leading-[160%] text-[#998f8f]/90">
                      {job.highlights.map((item, idx) => (
                        <li key={idx}>
                          <HighlightedText text={item} />
                        </li>
                      ))}
                    </ul>

                    {/* Technology Pills */}
                    {job.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {job.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full px-2.5 py-0.5 text-[12px] font-medium bg-white/[0.05] text-white/85 border border-white/[0.08]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </SectionReveal>
  );
}
