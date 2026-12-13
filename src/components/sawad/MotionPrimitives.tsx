"use client";

import React from "react";
import { motion } from "motion/react";

const FRAMER_EASE = [0.44, 0, 0.56, 1] as const;

export function HeroAppear({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0.001, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: FRAMER_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionReveal({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0.001, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: FRAMER_EASE }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export function SectionHeading({
  top,
  muted,
  as = "h2",
}: {
  top: string;
  muted: string;
  as?: "h1" | "h2";
}) {
  const Tag = as;
  const sizeClass =
    as === "h1"
      ? "text-[52px] min-[810px]:text-[86px] min-[1080px]:text-[94px] min-[1440px]:text-[110px]"
      : "text-[42px] min-[810px]:text-[74px] min-[1080px]:text-[90px]";

  return (
    <Tag
      className={`${sizeClass} font-bold uppercase leading-[100%] tracking-normal text-white text-center min-[1080px]:text-left`}
    >
      {top}
      <br />
      <span className="text-[rgba(182,180,189,0.2)]">{muted}</span>
    </Tag>
  );
}
