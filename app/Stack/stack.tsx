import React from "react";

export default function Stack() {
  return (
    <section
      id="stack-intro"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-28 sm:py-36 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Eyebrow */}
        <div className="mb-10 sm:mb-14">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3]">
            01 — Tech Stack &amp; Ecosystem
          </span>
        </div>

        {/* Large Editorial Display Heading */}
        <h1 className="text-5xl sm:text-7xl lg:text-[116px] font-black uppercase tracking-[-0.04em] leading-[0.94] text-[#F2F0ED] mb-12 sm:mb-16">
          TOOLS I <br className="hidden sm:block" />
          BUILD <span className="text-[#800020]">WITH.</span>
        </h1>

        {/* Asymmetric Split Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 pt-8 border-t border-[#1C1C1C]">
          <div className="lg:col-span-5 hidden lg:block">
            <span className="text-xs font-mono uppercase tracking-widest text-[#9A9EA3]">
              Core Environment
            </span>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xl sm:text-2xl md:text-[26px] font-normal text-[#F2F0ED]/95 leading-[1.55] tracking-[-0.015em]">
              Technologies, tools and workflows I use while developing projects
              and expanding my software development skills.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
