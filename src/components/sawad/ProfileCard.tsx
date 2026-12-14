/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { SAWAD_DATA } from "@/data/sawad";
import { HeroAppear } from "./MotionPrimitives";

const SOCIAL_ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
} as const;

export function ProfileCard() {
  const [imgError, setImgError] = useState(false);
  const letters = SAWAD_DATA.profile.name.split("");

  return (
    <HeroAppear
      delay={0}
      className="z-10 w-full min-[1080px]:w-[344px] min-[1080px]:sticky min-[1080px]:top-[40px] flex-none"
    >
      <div className="relative w-full rounded-[24px] bg-[#1c1917]/95 border border-white/10 shadow-2xl backdrop-blur-xl overflow-hidden">
        {/* Layered blurred ambient header cover */}
        <div className="relative h-[120px] w-full overflow-hidden bg-gradient-to-br from-[#2a1d17] via-[#1c1917] to-[#1e2318]">
          <div className="pointer-events-none absolute -top-8 -left-8 w-40 h-40 rounded-full bg-[#f46c38]/30 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 -right-8 w-44 h-44 rounded-full bg-[#c5ff41]/20 blur-2xl" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c1917] via-transparent to-transparent" />

          {/* Availability pill */}
          {/* <div className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-black/45 border border-white/10 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-[#c5ff41]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c5ff41] animate-pulse" />
            Available
          </div> */}
        </div>

        {/* Main Card Body */}
        <div className="relative px-5 pb-6 -mt-14 flex flex-col items-center text-center">
          {/* Avatar */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="relative w-[250px] h-[250px] rounded-[24px] overflow-hidden ring-4 ring-[#151312] border border-white/15 bg-[#151312] shadow-xl flex items-center justify-center"
          >
            {SAWAD_DATA.profile.image && !imgError ? (
              <img
                src={SAWAD_DATA.profile.image}
                alt={SAWAD_DATA.profile.name}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#26201d] to-[#151312]">
                <span className="text-[36px] font-bold tracking-[-0.04em] text-white">
                  {SAWAD_DATA.profile.initials}
                </span>
              </div>
            )}
          </motion.div>

          {/* Letter-by-letter motion-enhanced Name */}
          <h2 className="mt-4 text-[22px] min-[810px]:text-[24px] font-bold leading-[120%] tracking-[-0.02em] text-white flex flex-wrap justify-center">
            {letters.map((char, index) => (
              <motion.span
                key={`${char}-${index}`}
                whileHover={{ y: -2, color: "#f46c38" }}
                transition={{ type: "spring", stiffness: 450, damping: 20 }}
                style={{ animationDelay: `${index * 20}ms` }}
                className="inline-block animate-in fade-in slide-in-from-bottom-1 duration-300 fill-mode-both cursor-default"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </h2>

          {/* Role & Location */}
          <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13px]">
            <span className="inline-flex items-center gap-1 text-[#998f8f]">
              <MapPin className="w-3.5 h-3.5 text-[#c5ff41]" />
              Chennai, India
            </span>
          </div>

          {/* Two-column Resume & Email Me — Let's Connect bar (replacing Followers/Following) */}
          <div className="mt-5 w-full grid grid-cols-2 rounded-[14px] bg-white/[0.03] border border-white/[0.08] divide-x divide-white/[0.08] overflow-hidden">
          </div>

          {/* Interactive CTA Buttons */}
          <div className="mt-4 w-full flex items-center gap-2.5">
            <motion.a
              href={`mailto:${SAWAD_DATA.profile.email}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 h-[40px] rounded-[10px] bg-[#f46c38] hover:bg-[#e25d2b] text-white text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors shadow-sm"
            >
              <Mail className="w-4 h-4" />
              Let&apos;s Connect
            </motion.a>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1"
            >
              <Link
                href="https://amzn-amar-s3.s3.us-east-1.amazonaws.com/Amanalingeswaran+Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-[40px] rounded-[10px] bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-white text-[13px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                Resume
                <ArrowUpRight className="w-3.5 h-3.5 text-[#c5ff41]" />
              </Link>
            </motion.div>
          </div>

          {/* Social Icon Row */}
          <div className="mt-5 pt-4 w-full border-t border-white/[0.08] flex items-center justify-center gap-3">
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
                  className="p-2 rounded-[10px] bg-white/[0.04] border border-white/[0.06] text-[#f46c38] hover:bg-[#f46c38]/15 hover:border-[#f46c38]/30 transition-colors"
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </HeroAppear>
  );
}
