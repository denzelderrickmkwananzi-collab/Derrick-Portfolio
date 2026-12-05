import React from "react";

const workflowSteps = [
  {
    number: "01.",
    title: "Understand",
    description: "Define the idea, purpose and requirements.",
  },
  {
    number: "02.",
    title: "Plan",
    description: "Organize the structure, layout and features.",
  },
  {
    number: "03.",
    title: "Build",
    description: "Develop the interface and functionality.",
  },
  {
    number: "04.",
    title: "Test & Improve",
    description: "Debug, refine and improve the experience.",
  },
  {
    number: "05.",
    title: "Maintain & Learn",
    description: "Use version control, review the work and keep improving.",
  },
];

export default function Work() {
  return (
    <section
      id="how-i-work"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] py-24 sm:py-32 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 mb-14 border-b border-[#1C1C1C]">
          <div className="space-y-4">
            <span className="block text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3]">
              04 — Development Process
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F2F0ED]">
              How I <span className="text-[#800020]">Work.</span>
            </h2>
          </div>

          <p className="text-base text-[#9A9EA3] leading-[1.7] max-w-md">
            A clear, repeatable workflow I follow to take an idea from an
            initial concept to a working, well-maintained web application.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {workflowSteps.map((step) => (
            <div
              key={step.number}
              className="border-t-2 border-[#1C1C1C] hover:border-[#800020] pt-6 transition-colors duration-200 flex flex-col justify-between"
            >
              <div>
                
                <span className="block font-mono text-sm font-bold text-[#800020] mb-4">
                  {step.number}
                </span>

                <h3 className="text-xl font-bold tracking-tight text-[#F2F0ED] mb-2.5">
                  {step.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#9A9EA3] leading-[1.65]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
