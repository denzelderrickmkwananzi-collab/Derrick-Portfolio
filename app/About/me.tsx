import React from "react";

const highlights = [
  {
    label: "Background",
    value: "Junior Software Developer",
  },
  {
    label: "Current Focus",
    value: "Frontend to Full-Stack Transition",
  },
  {
    label: "What I Build",
    value: "Websites & Web Applications",
  },
  {
    label: "Approach",
    value: "Hands-On Practice & Steady Iteration",
  },
];

export default function AboutMe() {
  return (
    <section
      id="about"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-24 sm:py-32 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Section Heading & Quick Overview */}
          <div className="lg:col-span-5 space-y-6">
            <span className="block text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3]">
              02 — A Little About Me
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F2F0ED]">
              From Interfaces to{" "}
              <span className="text-[#800020]">Complete Systems.</span>
            </h2>

            {/* Clean Key-Value Ledger */}
            <div className="pt-4 border-t border-[#1C1C1C] space-y-4">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 border-b border-[#1C1C1C]/60 pb-3"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-[#9A9EA3]">
                    {item.label}
                  </span>
                  <span className="text-sm font-semibold text-[#F2F0ED] text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Personal & Professional Story */}
          <div className="lg:col-span-7 lg:pt-10 space-y-6 text-base sm:text-[17px] text-[#9A9EA3] leading-[1.8]">
            <p className="text-[#F2F0ED] text-lg sm:text-xl font-medium leading-[1.65]">
              I&apos;m Denzel Derrick Mkwananzi, a junior software developer with
              a practical foundation in building responsive websites and web
              applications.
            </p>

            <p>
              My background in software development began with curiosity about
              how ideas turn into functional screens people interact with every
              day. Starting with frontend technologies like HTML, CSS,
              JavaScript, React, and Tailwind CSS gave me a strong appreciation
              for clean structure, usability, and visual clarity.
            </p>

            <p>
              As my projects grew more ambitious, I naturally expanded from
              frontend development into broader full-stack work—learning Next.js,
              Python, APIs, and backend fundamentals so I can understand and
              build how data, server logic, and user interfaces work together.
            </p>

            <p>
              I approach learning by building consistently, breaking problems into
              smaller parts, and treating every bug or code review as a direct
              way to write cleaner, more dependable software.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
