import React from "react";

const qualities = [
  {
    index: "01",
    title: "Problem-Solving Mindset",
    detail:
      "Approaching bugs and technical blockers logically—breaking unfamiliar issues down step by step until a working solution takes shape.",
  },
  {
    index: "02",
    title: "Creativity",
    detail:
      "Finding thoughtful, practical ways to structure layouts and solve everyday user challenges through clean code.",
  },
  {
    index: "03",
    title: "Willingness to Learn",
    detail:
      "Staying curious, asking questions, and actively picking up new frameworks, patterns, and feedback on every build.",
  },
  {
    index: "04",
    title: "Adaptability",
    detail:
      "Adjusting quickly when requirements shift, new tools are introduced, or an initial approach needs to be reworked.",
  },
  {
    index: "05",
    title: "Practical Development Experience",
    detail:
      "Hands-on practice building, debugging, and deploying real web applications from scratch rather than relying solely on theory.",
  },
  {
    index: "06",
    title: "Interest in Both Frontend & Backend",
    detail:
      "Enjoying the full picture—from crafting responsive user interfaces to understanding how APIs, databases, and server logic connect.",
  },
  {
    index: "07",
    title: "Basic UI/UX Awareness",
    detail:
      "Keeping spacing, typography, readability, and user flow in mind so applications feel intuitive and straightforward to navigate.",
  },
];

export default function Quality() {
  return (
    <section
      id="what-i-bring"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-24 sm:py-32 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <span className="block text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3]">
              03 — Capabilities &amp; Mindset
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F2F0ED]">
              What I <span className="text-[#800020]">Bring.</span>
            </h2>

            <p className="text-base text-[#9A9EA3] leading-[1.7] max-w-md pt-1">
              I am still early in my engineering journey, so I don&apos;t claim
              to know everything. Instead, I bring a strong foundation, genuine
              curiosity, and developing strengths I sharpen with every project.
            </p>
          </div>

          {/* Right Numbered Qualities Ledger */}
          <div className="lg:col-span-7 border-t border-[#1C1C1C]">
            {qualities.map((item) => (
              <div
                key={item.index}
                className="py-7 border-b border-[#1C1C1C] grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline transition-colors duration-200 hover:border-[#800020]"
              >
                {/* Index & Title */}
                <div className="sm:col-span-5 flex items-baseline gap-3.5">
                  <span className="font-mono text-xs font-bold text-[#800020]">
                    {item.index}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#F2F0ED]">
                    {item.title}
                  </h3>
                </div>

                {/* Developing Strength Description */}
                <p className="sm:col-span-7 text-sm sm:text-[15px] text-[#9A9EA3] leading-[1.65]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
