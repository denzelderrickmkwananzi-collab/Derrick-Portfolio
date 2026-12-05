import React from "react";

export default function Build() {
  return (
    <section
      id="why-i-build"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-28 sm:py-36 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Minimal Section Index */}
        <div className="flex items-center gap-3 mb-10 sm:mb-14">
          <span className="w-2 h-2 rounded-full bg-[#800020]" />
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3]">
            01 — Philosophy
          </span>
        </div>

        {/* Large Editorial Display Heading */}
        <h2 className="text-6xl sm:text-8xl lg:text-[128px] font-black uppercase tracking-[-0.04em] leading-[0.94] text-[#F2F0ED] mb-12 sm:mb-16">
          WHY I <span className="text-[#800020]">BUILD.</span>
        </h2>

        {/* Asymmetric Right-Aligned Short Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 pt-8 border-t border-[#1C1C1C]">
          <div className="lg:col-span-5 hidden lg:block">
            <span className="text-xs font-mono uppercase tracking-widest text-[#9A9EA3]">
              Craft &amp; Curiosity
            </span>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xl sm:text-2xl md:text-[28px] font-normal text-[#F2F0ED]/95 leading-[1.5] tracking-[-0.015em]">
              I enjoy turning ideas into functional experiences. Every project
              gives me an opportunity to solve problems, explore new
              possibilities and turn what I learn into something tangible.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
