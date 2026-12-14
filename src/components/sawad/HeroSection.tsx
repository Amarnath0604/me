"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Layers, LayoutGrid } from "lucide-react";
import { SAWAD_DATA } from "@/data/sawad";
import { HeroAppear, SectionHeading } from "./MotionPrimitives";
import { OrangeCardWaveSvg, LimeCardZigzagSvg } from "./SawadIcons";

function AnimatedCounter({ value }: { value: string }) {
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  const prefix = match?.[1] ?? "";
  const numericStr = match?.[2] ?? "0";
  const target = parseFloat(numericStr);
  const decimals = numericStr.includes(".") ? numericStr.split(".")[1].length : 0;
  const suffix = match?.[3] ?? "";
  const [count, setCount] = useState(target);

  useEffect(() => {
    let raf = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(eased * target);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <span>
      {prefix}
      {decimals > 0 ? count.toFixed(decimals) : Math.round(count)}
      {suffix}
    </span>
  );
}

export function HeroSection() {
  return (
    <HeroAppear
      delay={0.2}
      className="w-full flex flex-col items-center gap-[70px] min-[810px]:gap-[60px]"
    >
      {/* Headline & Bio */}
      <div className="w-full flex flex-col items-center min-[1080px]:items-start gap-[10px]">
        <SectionHeading
          as="h1"
          top={SAWAD_DATA.hero.headingTop}
          muted={SAWAD_DATA.hero.headingMuted}
        />
        <p className="w-full max-w-[480px] text-[16px] min-[1080px]:text-[18px] leading-[140%] text-[#998f8f] text-center min-[1080px]:text-left">
          {SAWAD_DATA.hero.subtitle}
        </p>
      </div>

      {/* Stats Row */}
      <div className="w-full flex flex-wrap min-[810px]:flex-nowrap items-center justify-center min-[1080px]:justify-start gap-[26px] min-[810px]:gap-[40px]">
        {SAWAD_DATA.hero.stats.map((stat) => (
          <div
            key={stat.line1 + stat.line2}
            className="flex flex-col items-center min-[1080px]:items-start whitespace-nowrap"
          >
            <p className="text-[50px] min-[810px]:text-[60px] min-[1080px]:text-[70px] font-semibold leading-[120%] tracking-[-0.01em] text-white">
              <AnimatedCounter value={stat.value} />
            </p>
            <p className="text-[14px] min-[810px]:text-[16px] leading-[120%] tracking-[-0.01em] text-[#998f8f] uppercase">
              {stat.line1}
            </p>
            <p className="text-[14px] min-[810px]:text-[16px] leading-[120%] tracking-[-0.01em] text-[#998f8f] uppercase">
              {stat.line2}
            </p>
          </div>
        ))}
      </div>

      {/* Feature Cards Row */}
      <div className="w-full flex flex-col min-[810px]:flex-row items-center min-[810px]:items-stretch justify-start gap-[20px] min-[1440px]:gap-[30px] min-[810px]:h-[240px] min-[1080px]:h-[260px] min-[1440px]:h-[240px]">
        {/* Orange Card */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25, ease: [0.44, 0, 0.56, 1] }}
          className="relative w-full max-w-[350px] min-[810px]:w-[300px] min-[1080px]:w-[260px] min-[1440px]:w-[300px] min-h-[210px] min-[810px]:h-full bg-[#f46c38] rounded-[10px] pt-[40px] px-[20px] pb-[22px] flex flex-col items-start justify-between gap-[24px] overflow-hidden flex-none group"
        >
          <div className="pointer-events-none absolute -top-[57px] -left-[58px] -right-[58px] h-[251px] flex items-center justify-center">
            <OrangeCardWaveSvg className="w-[388px] h-[155px]" />
          </div>
          <div className="pointer-events-none absolute -bottom-[1px] -left-[54px] -right-[34px] h-[155px] flex items-center justify-center">
            <OrangeCardWaveSvg className="w-[388px] h-[155px]" />
          </div>

          <div className="relative z-10 w-[38px] h-[41px] flex items-center justify-start text-white">
            <Layers className="w-[34px] h-[34px]" strokeWidth={1.75} />
          </div>

          <div className="relative z-10 w-full flex-1 flex flex-col items-end justify-between gap-[16px]">
            <p className="w-full text-[22px] min-[1440px]:text-[24px] font-medium leading-[110%] text-white text-left">
              {SAWAD_DATA.hero.cards[0].title}
            </p>
            <Link
              href={SAWAD_DATA.hero.cards[0].href}
              aria-label="View Experience"
              className="w-[32px] h-[32px] rounded-[6px] border border-white flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#f46c38] transition-colors duration-200 flex-none"
            >
              <ArrowRight className="w-[18px] h-[18px]" strokeWidth={2} />
            </Link>
          </div>
        </motion.div>

        {/* Lime Card */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25, ease: [0.44, 0, 0.56, 1] }}
          className="relative w-full max-w-[350px] min-[810px]:max-w-none min-[810px]:flex-1 min-h-[210px] min-[810px]:h-full bg-[#c5ff41] rounded-[10px] pt-[40px] px-[20px] pb-[22px] flex flex-col items-start justify-between gap-[24px] overflow-hidden group"
        >
          <div className="pointer-events-none absolute -top-[60px] -right-[36px] w-[422px] h-[284px]">
            <LimeCardZigzagSvg className="w-full h-full" />
          </div>
          <div className="pointer-events-none absolute -bottom-[65px] min-[810px]:-bottom-[88px] min-[1080px]:-bottom-[52px] -left-[3px] min-[810px]:-left-[29px] min-[1080px]:-left-[36px] min-[1440px]:-left-[3px] w-[329px] h-[146px] rotate-[4deg]">
            <LimeCardZigzagSvg className="w-[422px] h-[284px]" />
          </div>

          <div className="relative z-10 w-[38px] h-[41px] flex items-center justify-start text-[#151312]">
            <LayoutGrid className="w-[34px] h-[34px]" strokeWidth={1.75} />
          </div>

          <div className="relative z-10 w-full flex-1 flex flex-col items-end justify-between gap-[16px]">
            <p className="w-full text-[22px] min-[1440px]:text-[24px] font-medium leading-[110%] text-[#151312] text-left">
              {SAWAD_DATA.hero.cards[1].title}
            </p>
            <Link
              href={SAWAD_DATA.hero.cards[1].href}
              aria-label="View Projects"
              className="w-[32px] h-[32px] rounded-[6px] border border-[#151312] flex items-center justify-center text-[#151312] group-hover:bg-[#151312] group-hover:text-[#c5ff41] transition-colors duration-200 flex-none"
            >
              <ArrowRight className="w-[18px] h-[18px]" strokeWidth={2} />
            </Link>
          </div>
        </motion.div>
      </div>
    </HeroAppear>
  );
}
