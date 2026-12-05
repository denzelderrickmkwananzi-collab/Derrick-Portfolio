"use client";

import "react";


import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostman,
} from "@icons-pack/react-simple-icons";

const devStack = [
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", icon: SiCss, color: "#1572B6" },
  { name: "JavaScript", icon: SiJavascript, color: "#800020" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "REST APIs", icon: SiPostman, color: "#FF6C37" },
];


export default function Dev() {
  // Duplicate array so the infinite horizontal scroll loops seamlessly
  const tickerItems = [...devStack, ...devStack];

  return (
    <section
      id="soft-skills"
      className="w-full bg-bg-primary text-text-primary font-sans py-16 overflow-hidden"
    >
      {/* Horizontal Marquee Strip (Exact Video Style with Hairline Borders & Edge Fade) */}
      <div className="relative w-full border-y border-border-subtle bg-bg-surface/60 py-5 overflow-hidden group">
        {/* Left & Right Soft Gradient Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-bg-primary to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-bg-primary to-transparent z-10" />

        {/* Scrolling Track (Pauses on Hover) */}
        <div className="flex w-max items-center animate-soft-skills-marquee group-hover:[animation-play-state:paused]">
          {tickerItems.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <div key={`${skill.name}-${index}`} className="flex items-center">
                <Icon
                  size={18}
                  color={skill.color}
                  aria-hidden="true"
                  className="ml-5 sm:ml-7"
                />
                <span className="text-[14px] sm:text-[15px] font-medium text-text-secondary whitespace-nowrap px-3 tracking-tight">
                  {skill.name}
                </span>
                <span
                  aria-hidden="true"
                  className="text-xs font-normal text-[#800020] select-none"
                >
                  +
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Seamless Keyframe Animation */}
      <style jsx>{`
        @keyframes softSkillsMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-soft-skills-marquee {
          animation: softSkillsMarquee 32s linear infinite;
        }
      `}</style>
    </section>
  );
}
