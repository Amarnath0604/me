"use client";

import React, { useEffect, useRef, useState } from "react";

export function HeroAppear({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      style={delay ? { animationDelay: `${delay}s` } : undefined}
      className={`animate-in fade-in slide-in-from-top-4 duration-500 fill-mode-both ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionReveal({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.95) {
      setVisible(false);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`transition-all duration-500 ease-[cubic-bezier(0.44,0,0.56,1)] ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${className}`}
    >
      {children}
    </section>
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
