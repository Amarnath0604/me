"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SAWAD_DATA } from "@/data/sawad";
import { SectionReveal, SectionHeading } from "./MotionPrimitives";

export function BlogSection({ isTopPage = false }: { isTopPage?: boolean }) {
  return (
    <SectionReveal
      id="thoughts"
      className={`w-full flex flex-col items-center gap-[20px] ${
        isTopPage
          ? "pt-0"
          : "pt-[80px] min-[810px]:pt-[90px] min-[1080px]:pt-[120px]"
      }`}
    >
      <div className="w-full">
        <SectionHeading
          as={isTopPage ? "h1" : "h2"}
          top={SAWAD_DATA.blog.headingTop}
          muted={SAWAD_DATA.blog.headingMuted}
        />
      </div>

      <div className="w-full flex flex-col">
        {SAWAD_DATA.blog.items.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group relative w-full flex flex-col items-start gap-[20px] px-[8px] py-[20px] min-[810px]:px-[16px] min-[810px]:py-[30px] rounded-[16px] hover:bg-white/[0.03] transition-colors duration-200"
          >
            <div className="w-full max-w-[480px] flex flex-col items-start gap-[14px]">
              <h3 className="text-[18px] min-[810px]:text-[20px] min-[1080px]:text-[26px] font-semibold leading-[120%] text-white">
                {post.title}
              </h3>
              <p className="text-[16px] leading-[140%] text-[#998f8f]">
                {post.excerpt}
              </p>
            </div>

            <div className="w-full flex items-center justify-between text-[14px] min-[810px]:text-[16px] leading-[110%] text-[#998f8f]">
              <time>{post.date}</time>
              <span>{post.readTime}</span>
            </div>

            <span
              aria-hidden="true"
              className="hidden min-[810px]:flex items-center justify-center w-[20px] h-[20px] text-[#f46c38] absolute top-[36px] right-[16px] group-hover:top-[29px] group-hover:right-[8px] transition-all duration-200"
            >
              <ArrowUpRight className="w-[20px] h-[20px]" strokeWidth={2} />
            </span>
          </Link>
        ))}
      </div>
    </SectionReveal>
  );
}
