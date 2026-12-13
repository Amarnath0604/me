"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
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
    <div className="absolute top-[20px] min-[810px]:top-[30px] left-1/2 -translate-x-1/2 z-20">
      <nav
        aria-label="Primary"
        className="flex items-center justify-center gap-[18px] h-[48px] px-[20px] rounded-[16px] bg-white/[0.03]"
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
                className="relative flex items-center justify-center w-[30px] h-[30px] rounded-full transition-colors"
              >
                <span
                  className={`flex items-center justify-center p-1 rounded-[6px] transition-colors duration-200 ${
                    isCurrent
                      ? "text-white"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  <Icon className="w-[20px] h-[20px]" strokeWidth={1.75} />
                </span>
              </Link>

              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18, ease: [0.44, 0, 0.56, 1] }}
                    className="pointer-events-none absolute -bottom-[30px] left-1/2 -translate-x-1/2 z-10 px-[10px] py-[4px] rounded-[8px] bg-white/10 backdrop-blur-sm"
                  >
                    <span className="block whitespace-nowrap text-[12px] leading-[12px] text-white font-normal">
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
