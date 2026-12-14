"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Home, Folder, Briefcase, Wrench, SquarePen } from "lucide-react";
import { SAWAD_DATA } from "@/data/sawad";

const NAV_ICON_MAP = {
  home: Home,
  projects: Folder,
  experience: Briefcase,
  tools: Wrench,
  thoughts: SquarePen,
} as const;

export function Navbar() {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="fixed top-[18px] left-1/2 -translate-x-1/2 min-[1080px]:top-1/2 min-[1080px]:left-5 min-[1080px]:translate-x-0 min-[1080px]:-translate-y-1/2 z-30">
      <nav
        aria-label="Primary"
        className="flex flex-row min-[1080px]:flex-col items-center justify-center gap-[14px] min-[1080px]:gap-[12px] h-[48px] min-[1080px]:h-auto px-[18px] min-[1080px]:px-[10px] min-[1080px]:py-[14px] rounded-[16px] bg-[#1b1918]/90 border border-white/[0.08] backdrop-blur-md shadow-lg"
      >
        {SAWAD_DATA.nav.map((item) => {
          const Icon = NAV_ICON_MAP[item.icon];
          const isCurrent =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const isHovered = hovered === item.href;

          return (
            <div
              key={item.href}
              className="relative flex items-center justify-center w-[36px] h-[36px]"
              onMouseEnter={() => setHovered(item.href)}
              onMouseLeave={() => setHovered(null)}
            >
              <Link
                href={item.href}
                aria-label={item.label}
                aria-current={isCurrent ? "page" : undefined}
                className={`relative flex items-center justify-center w-[36px] h-[36px] rounded-[10px] transition-all duration-200 ${
                  isCurrent
                    ? "bg-[#f46c38]/15 text-[#f46c38]"
                    : "text-white/70 hover:text-white hover:bg-white/[0.06]"
                }`}
              >
                <Icon className="w-[19px] h-[19px]" strokeWidth={1.85} />
              </Link>

              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.15, ease: [0.44, 0, 0.56, 1] }}
                    className="pointer-events-none absolute -bottom-[34px] left-1/2 -translate-x-1/2 min-[1080px]:bottom-auto min-[1080px]:top-1/2 min-[1080px]:-translate-y-1/2 min-[1080px]:left-[50px] min-[1080px]:translate-x-0 z-20 px-[10px] py-[5px] rounded-[8px] bg-[#242120] border border-white/10 shadow-md"
                  >
                    <span className="block whitespace-nowrap text-[12px] leading-[12px] text-white font-medium">
                      {item.label}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>
    </div>
  );
}
