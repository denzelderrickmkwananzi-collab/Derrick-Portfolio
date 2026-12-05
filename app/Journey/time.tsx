import React from "react";

const timelineSteps = [
  {
    number: "01",
    duration: "2 Weeks",
    title: "Programming Fundamentals",
    description:
      "Python fundamentals, logic, variables, functions and problem-solving.",
  },
  {
    number: "02",
    duration: "1 Month",
    title: "Web Foundations",
    description:
      "HTML, CSS, JavaScript and responsive web design.",
  },
  {
    number: "03",
    duration: "1 Month",
    title: "Frontend Development",
    description:
      "React, components, reusable interfaces and Tailwind CSS.",
  },
  {
    number: "04",
    duration: "1 Month",
    title: "Developer Workflow",
    description:
      "Git, GitHub, version control and working with APIs.",
  },
  {
    number: "05",
    duration: "6+ Months — Ongoing",
    title: "Expanding into Full-Stack",
    description:
      "Next.js, backend fundamentals, server/client concepts and understanding how frontend connects to backend systems.",
  },
];

export default function Timeline() {
  return (
    <section
      id="learning-timeline"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-24 sm:py-32 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <span className="block text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3]">
              02 — Step by Step
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F2F0ED]">
              Learning <span className="text-[#800020]">Timeline.</span>
            </h2>

            <p className="text-base text-[#9A9EA3] leading-[1.7] max-w-md pt-1">
              A look at how my technical foundation has progressed—from writing
              basic logic in Python to building connected full-stack web
              applications.
            </p>
          </div>

          <div className="lg:col-span-7 relative border-l border-[#1C1C1C] ml-3 sm:ml-4 pl-8 sm:pl-12 space-y-12">
            {timelineSteps.map((step) => (
              <div key={step.number} className="relative group">
                
                <span
                  aria-hidden="true"
                  className="absolute -left-[37px] sm:-left-[53px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#1C1C1C] ring-4 ring-[#0B0B0B] transition-colors duration-200 group-hover:bg-[#800020]"
                />

                <div className="flex flex-wrap items-center gap-3 mb-2.5">
                  <span className="font-mono text-sm font-bold text-[#800020]">
                    {step.number}
                  </span>
                  <span className="text-[#1C1C1C]">/</span>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#9A9EA3]">
                    {step.duration}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#F2F0ED] mb-2.5">
                  {step.title}
                </h3>

                <p className="text-base text-[#9A9EA3] leading-[1.7] max-w-xl">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
