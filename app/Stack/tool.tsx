import React from "react";
import {
  SiGit,
  SiGithub,
  SiNpm,
  SiGooglechrome,
  SiFigma,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

interface WorkflowTool {
  number: string;
  tool: string;
  purpose: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
}

const workflowTools: WorkflowTool[] = [
  {
    number: "01",
    tool: "Git",
    purpose: "Version control",
    icon: SiGit,
    iconColor: "text-[#F05032]",
  },
  {
    number: "02",
    tool: "GitHub",
    purpose: "Repositories and code collaboration",
    icon: SiGithub,
    iconColor: "text-[#F2F0ED]",
  },
  {
    number: "03",
    tool: "VS Code",
    purpose: "Development environment",
    icon: VscVscode,
    iconColor: "text-[#007ACC]",
  },
  {
    number: "04",
    tool: "npm",
    purpose: "Package management",
    icon: SiNpm,
    iconColor: "text-[#CB3837]",
  },
  {
    number: "05",
    tool: "Browser DevTools",
    purpose: "Testing and debugging",
    icon: SiGooglechrome,
    iconColor: "text-[#4285F4]",
  },
  {
    number: "06",
    tool: "Figma",
    purpose: "Interface design and visual planning",
    icon: SiFigma,
    iconColor: "text-[#F24E1E]",
  },
];

export default function StackWork() {
  return (
    <section
      id="tools-workflow"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-24 sm:py-32 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <span className="block text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3]">
              03 — Tools &amp; Workflow
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F2F0ED]">
              Daily <span className="text-[#800020]">Workflow.</span>
            </h2>

            <p className="text-base text-[#9A9EA3] leading-[1.7] pt-1">
              The core tools I rely on to manage code, test interfaces,
              collaborate, and plan layouts from start to deployment.
            </p>
          </div>

          {/* Right Structured Tool & Purpose Ledger */}
          <div className="lg:col-span-8 border-t border-[#1C1C1C]">
            {/* Table Column Header (Desktop) */}
            <div className="hidden sm:grid sm:grid-cols-12 gap-6 py-4 border-b border-[#1C1C1C] text-xs font-mono uppercase tracking-wider text-[#9A9EA3]">
              <div className="sm:col-span-5">Tool</div>
              <div className="sm:col-span-7">Purpose</div>
            </div>

            {workflowTools.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.number}
                  className="py-6 sm:py-7 border-b border-[#1C1C1C] grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-center transition-colors duration-200 hover:border-[#800020]"
                >
                  {/* Tool Name + Official Package Icon */}
                  <div className="sm:col-span-5 flex items-center gap-3.5">
                    <span className="font-mono text-xs font-bold text-[#800020] w-5">
                      {item.number}
                    </span>

                    <div className="w-9 h-9 rounded-lg bg-[#1C1C1C] border border-[#1C1C1C] flex items-center justify-center shrink-0">
                      <IconComponent className={`w-4 h-4 ${item.iconColor}`} />
                    </div>

                    <h3 className="text-lg font-bold tracking-tight text-[#F2F0ED]">
                      {item.tool}
                    </h3>
                  </div>

                  {/* Purpose Description */}
                  <p className="sm:col-span-7 text-sm sm:text-[15px] text-[#9A9EA3] pl-8 sm:pl-0">
                    {item.purpose}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
