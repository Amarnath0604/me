import React from "react";
import { Navbar } from "./Navbar";
import { ProfileCard } from "./ProfileCard";
import { Footer } from "./Footer";

export function SawadShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen w-full bg-[#151312] text-white flex flex-col items-center pt-[100px] min-[810px]:pt-[120px] min-[1080px]:pt-[160px]">
      <Navbar />
      <div className="w-full flex justify-center">
        <div className="w-full max-w-[1140px] px-[20px] min-[810px]:px-[30px] min-[1080px]:px-[40px] min-[1440px]:px-0 flex flex-col min-[1080px]:flex-row items-start gap-[40px] min-[1080px]:gap-[50px] min-[1440px]:gap-[100px]">
          <ProfileCard />
          <main className="w-full min-[1080px]:flex-1 min-w-0 flex flex-col">
            {children}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}
