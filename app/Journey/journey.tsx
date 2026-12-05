import React from "react";

export default function Journey() {
  return (
    <section
      id="journey-intro"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-28 sm:py-36 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-10 sm:mb-14">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3]">
            01 — My Development Journey
          </span>
        </div>

        <h1 className="text-5xl sm:text-7xl lg:text-[112px] font-black uppercase tracking-[-0.04em] leading-[0.95] text-[#F2F0ED] mb-12 sm:mb-16">
          FROM CURIOSITY <br className="hidden sm:block" />
          TO <span className="text-[#800020]">CODE.</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 pt-8 border-t border-[#1C1C1C]">
          <div className="lg:col-span-5 hidden lg:block">
            <span className="text-xs font-mono uppercase tracking-widest text-[#9A9EA3]">
              How It Started
            </span>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xl sm:text-2xl md:text-[26px] font-normal text-[#F2F0ED]/95 leading-[1.55] tracking-[-0.015em]">
              My journey into software development has been driven by
              curiosity, hands-on practice and a desire to understand how
              digital products are built. Each new technology builds on the
              previous one, helping me turn ideas into increasingly functional
              projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
