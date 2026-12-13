/* eslint-disable @next/next/no-img-element */
"use client";

import React from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { SAWAD_DATA } from "@/data/sawad";
import { ProfileTopArcSvg, ProfileMiddleFlameArcSvg } from "./SawadIcons";
import { HeroAppear } from "./MotionPrimitives";

const SOCIAL_ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
} as const;

export function ProfileCard() {
  return (
    <HeroAppear
      delay={0}
      className="z-10 w-full min-[1080px]:w-min min-[1080px]:sticky min-[1080px]:top-[40px] flex-none"
    >
      <div className="relative w-full min-[1080px]:w-[344px] min-[810px]:h-[540px] min-[1080px]:h-[640px] bg-white rounded-[16px] px-[20px] py-[30px] flex flex-col items-center justify-start gap-[24px] overflow-hidden">
        {/* Top-left dashed orange arc */}
        <div className="pointer-events-none absolute -top-[37px] min-[810px]:-top-[34px] min-[1080px]:-top-[18px] left-0 min-[810px]:left-[171px] min-[1080px]:left-0 w-[194px] h-[100px] z-[1]">
          <ProfileTopArcSvg className="w-full h-full" />
        </div>

        {/* Portrait / Monogram Card */}
        <div className="relative w-full max-w-[260px] min-[810px]:w-[240px] h-[210px] min-[810px]:h-[284px] rounded-[16px] overflow-hidden flex-none bg-[#151312] flex flex-col items-center justify-center">
          {SAWAD_DATA.profile.image ? (
            <img
              src={SAWAD_DATA.profile.image}
              alt={SAWAD_DATA.profile.name}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#231f1d] via-[#151312] to-[#1e1a18] select-none">
              <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[#f46c38]/20 blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-[#c5ff41]/15 blur-2xl" />
              <span className="relative text-[64px] font-bold tracking-[-0.04em] text-white leading-none">
                {SAWAD_DATA.profile.initials}
              </span>
              <span className="relative mt-2 px-3 py-1 rounded-full bg-white/10 text-[11px] font-medium tracking-wider uppercase text-[#c5ff41]">
                React.js • TS
              </span>
            </div>
          )}
        </div>

        {/* Bio & Social Links */}
        <div className="relative w-full flex-1 flex flex-col items-center justify-start min-[810px]:justify-between gap-[16px] min-[810px]:gap-0 z-[2]">
          <h2 className="w-full text-center text-[26px] min-[810px]:text-[28px] font-bold leading-[110%] tracking-[-0.03em] text-[#151312]">
            {SAWAD_DATA.profile.name}
          </h2>

          <div className="w-full flex flex-col items-center gap-[16px] min-[810px]:gap-[20px] min-[1080px]:gap-[30px]">
            <p className="w-full max-w-[300px] text-center text-[16px] min-[810px]:text-[17px] font-medium leading-[120%] text-[#6a6b6e]">
              {SAWAD_DATA.profile.bio}
            </p>

            <div className="w-full flex items-center justify-center gap-[16px]">
              {SAWAD_DATA.profile.socials.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.icon];
                const isExternal = social.href.startsWith("http");
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={social.name}
                    whileHover={{ scale: 1.12, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="p-[6px] rounded-[6px] text-[#f46c38] hover:bg-[#f46c38]/10 transition-colors"
                  >
                    <Icon className="w-[22px] h-[22px]" strokeWidth={2} />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Middle-left dashed arc + flame badge */}
        <div className="pointer-events-none absolute top-[157px] -left-[165px] min-[810px]:top-[348px] min-[810px]:-left-[135px] w-[252px] h-[151px] min-[810px]:w-[270px] min-[810px]:h-[166px]">
          <ProfileMiddleFlameArcSvg className="w-full h-full" />
        </div>
      </div>
    </HeroAppear>
  );
}
