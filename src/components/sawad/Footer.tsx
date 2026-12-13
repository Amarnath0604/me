import React from "react";
import { SAWAD_DATA } from "@/data/sawad";

export function Footer() {
  return (
    <footer className="w-full flex flex-col items-center justify-center pt-[120px] min-[1080px]:pt-[160px] pb-[80px] px-4">
      <p className="text-[16px] leading-[140%] text-[#998f8f] text-center">
        {SAWAD_DATA.footer.name} |{" "}
        <a
          href={SAWAD_DATA.footer.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#f46c38] hover:underline"
        >
          GitHub
        </a>{" "}
        •{" "}
        <a
          href={SAWAD_DATA.footer.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#f46c38] hover:underline"
        >
          LinkedIn
        </a>{" "}
        •{" "}
        <a
          href={`mailto:${SAWAD_DATA.footer.email}`}
          className="text-[#f46c38] hover:underline"
        >
          Email
        </a>
      </p>
    </footer>
  );
}
