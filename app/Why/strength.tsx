import React from "react";

const strengths = [
  {
    number: "01",
    title: "Built to Solve",
    description:
      "I enjoy breaking problems into smaller pieces, understanding how they work and finding ways to solve them through development.",
    staggerClass: "lg:mt-0",
  },
  {
    number: "02",
    title: "Always Experimenting",
    description:
      "I like exploring new ideas, trying different approaches and learning by building instead of only reading.",
    staggerClass: "lg:mt-16",
  },
  {
    number: "03",
    title: "Growing Through Code",
    description:
      "I believe every project, challenge and mistake is an opportunity to become a better developer.",
    staggerClass: "lg:mt-0",
  },
  {
    number: "04",
    title: "Open to Collaboration",
    description:
      "I value exchanging ideas, learning from others and working toward useful solutions.",
    staggerClass: "lg:mt-16",
  },
];

export default function Strength() {
  return (
    <section
      id="strengths"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-24 sm:py-32 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 mb-16 border-b border-[#1C1C1C]">
          <div>
            <span className="block text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3] mb-3">
              02 — Core Strengths
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#F2F0ED]">
              How I Approach <span className="text-[#800020]">Development.</span>
            </h2>
          </div>

          <p className="text-sm text-[#9A9EA3] max-w-sm leading-relaxed">
            Four core habits that guide how I write code, learn new tools, and
            work with others.
          </p>
        </div>

        {/* 2x2 Staggered Editorial Text Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-12">
          {strengths.map((item) => (
            <div
              key={item.number}
              className={`border-t border-[#1C1C1C] pt-7 transition-colors duration-200 hover:border-[#800020] ${item.staggerClass}`}
            >
              {/* Number Index */}
              <span className="block font-mono text-sm font-bold text-[#800020] mb-4">
                {item.number}
              </span>

              {/* Strength Title */}
              <h3 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#F2F0ED] mb-3.5">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-base text-[#9A9EA3] leading-[1.7] max-w-lg">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
