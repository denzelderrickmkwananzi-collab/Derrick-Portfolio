import React from "react";

const focusAreas = [
  {
    number: "01",
    title: "Development",
    description:
      "Building functional websites and exploring application development.",
  },
  {
    number: "02",
    title: "Problem Solving",
    description:
      "Breaking problems down and finding practical solutions through code.",
  },
  {
    number: "03",
    title: "Continuous Learning",
    description:
      "Improving my skills through experimentation, projects and practice.",
  },
];

export default function Focus() {
  return (
    <section
      id="what-i-focus-on"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-24 sm:py-32 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 sm:mb-14">
          <span className="block text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3] mb-3">
            03 — What I Focus On
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#F2F0ED]">
            Core <span className="text-[#800020]">Focus Areas.</span>
          </h2>
        </div>

        {/* Three Small Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {focusAreas.map((item) => (
            <article
              key={item.number}
              className="bg-[#1C1C1C] border border-[#1C1C1C] hover:border-[#800020] rounded-2xl p-6 sm:p-7 transition-colors duration-200"
            >
              <span className="block font-mono text-xs font-bold text-[#800020] mb-4">
                {item.number}
              </span>

              <h3 className="text-xl font-bold tracking-tight text-[#F2F0ED] mb-2.5">
                {item.title}
              </h3>

              <p className="text-sm sm:text-[15px] text-[#9A9EA3] leading-[1.65]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
