"use client";

import React, { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { SAWAD_DATA } from "@/data/sawad";
import { SectionReveal, SectionHeading } from "./MotionPrimitives";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !budget || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setBudget("");
    setMessage("");
  };

  return (
    <SectionReveal
      id="contact"
      className="w-full flex flex-col items-start gap-[20px] min-[810px]:gap-[40px] pt-[80px] min-[810px]:pt-[90px] min-[1080px]:pt-[120px]"
    >
      <div className="w-full flex flex-col gap-3">
        <SectionHeading
          as="h2"
          top={SAWAD_DATA.contact.headingTop}
          muted={SAWAD_DATA.contact.headingMuted}
        />
        <p className="text-[15px] text-[#998f8f] text-center min-[1080px]:text-left">
          Reach out directly at{" "}
          <a
            href={`mailto:${SAWAD_DATA.profile.email}`}
            className="text-white hover:text-[#f46c38] underline underline-offset-4 transition-colors"
          >
            {SAWAD_DATA.profile.email}
          </a>{" "}
          or{" "}
          <a
            href={`tel:${SAWAD_DATA.profile.phone.replace(/\s+/g, "")}`}
            className="text-white hover:text-[#f46c38] underline underline-offset-4 transition-colors"
          >
            {SAWAD_DATA.profile.phone}
          </a>
          .
        </p>
      </div>

      <form onSubmit={handleSubmit} className="w-full flex flex-col gap-[20px]">
        <div className="w-full flex flex-col min-[810px]:flex-row items-center gap-[20px]">
          <label className="w-full min-[810px]:flex-1 flex flex-col gap-[10px]">
            <span className="text-[12px] font-medium text-[#888888]">Name</span>
            <input
              type="text"
              name="Name"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Your Name"
              className="w-full h-[40px] px-[12px] rounded-[8px] bg-[rgba(182,180,189,0.2)] text-[14px] text-white placeholder:text-[#999999] border border-transparent focus:border-[#f46c38] focus:outline-none transition-colors"
            />
          </label>

          <label className="w-full min-[810px]:flex-1 flex flex-col gap-[10px]">
            <span className="text-[12px] font-medium text-[#888888]">Email</span>
            <input
              type="email"
              name="Email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Your@email.com"
              className="w-full h-[40px] px-[12px] rounded-[8px] bg-[rgba(182,180,189,0.2)] text-[14px] text-white placeholder:text-[#999999] border border-transparent focus:border-[#f46c38] focus:outline-none transition-colors"
            />
          </label>
        </div>

        <label className="w-full flex flex-col gap-[10px]">
          <span className="text-[12px] font-medium text-[#888888] font-[Inter,sans-serif]">
            Inquiry Type
          </span>
          <div className="relative w-full">
            <select
              name="Budget"
              required
              value={budget}
              onChange={(e) => {
                setBudget(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              className={`w-full h-[40px] px-[12px] pr-[36px] rounded-[10px] bg-[rgba(182,180,189,0.2)] text-[14px] appearance-none border border-transparent focus:border-[#f46c38] focus:outline-none transition-colors ${
                budget ? "text-white" : "text-[#999999]"
              }`}
            >
              <option value="" disabled className="text-black/40">
                Select…
              </option>
              {SAWAD_DATA.contact.budgets.map((b) => (
                <option key={b} value={b} className="text-black">
                  {b}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none w-[16px] h-[16px] text-[#999999] absolute right-[12px] top-1/2 -translate-y-1/2"
              strokeWidth={1.75}
            />
          </div>
        </label>

        <label className="w-full flex flex-col gap-[10px]">
          <span className="text-[12px] text-[#998f8f]">Message</span>
          <textarea
            name="Message"
            required
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="Message"
            rows={4}
            className="w-full min-h-[100px] p-[12px] rounded-[8px] bg-[rgba(182,180,189,0.2)] text-[14px] text-white placeholder:text-[#999999] border border-transparent focus:border-[#f46c38] focus:outline-none transition-colors resize-y"
          />
        </label>

        <button
          type="submit"
          className="w-full h-[40px] rounded-[8px] bg-[#f46c38] hover:bg-[#e25d2b] active:scale-[0.99] text-white text-[14px] font-semibold font-[Inter,sans-serif] flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          {submitted ? (
            <>
              <Check className="w-4 h-4" />
              Message Sent
            </>
          ) : (
            "Submit"
          )}
        </button>
      </form>
    </SectionReveal>
  );
}
