import React from "react";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNextdotjs,
  SiPython,
} from "react-icons/si";

interface StackItem {
  name: string;
  icon?: React.ComponentType<{ className?: string }>;
  iconColor?: string;
}

interface StackCategory {
  number: string;
  title: string;
  items: StackItem[];
}

const categories: StackCategory[] = [
  {
    number: "01",
    title: "Frontend",
    items: [
      { name: "HTML", icon: SiHtml5, iconColor: "text-[#E34F26]" },
      { name: "CSS", icon: SiCss, iconColor: "text-[#1572B6]" },
      { name: "JavaScript", icon: SiJavascript, iconColor: "text-[#800020]" },
      { name: "React", icon: SiReact, iconColor: "text-[#61DAFB]" },
      { name: "Tailwind CSS", icon: SiTailwindcss, iconColor: "text-[#38BDF8]" },
      { name: "Next.js", icon: SiNextdotjs, iconColor: "text-[#F2F0ED]" },
    ],
  },
  {
    number: "02",
    title: "Backend",
    items: [
      { name: "Python", icon: SiPython, iconColor: "text-[#3776AB]" },
      { name: "APIs" },
      { name: "Backend fundamentals" },
    ],
  },
  {
    number: "03",
    title: "Web Development",
    items: [
      { name: "Responsive design" },
      { name: "Component-based development" },
    ],
  },
  {
    number: "04",
    title: "Design Knowledge",
    items: [
      { name: "UI/UX principles" },
      { name: "Interface design basics" },
    ],
  },
];

export default function StackDev() {
  return (
    <section
      id="stack-development"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-24 sm:py-32 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <span className="block text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3]">
              02 — Development
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F2F0ED]">
              Coding &amp; <span className="text-[#800020]">Capabilities.</span>
            </h2>

            <p className="text-base text-[#9A9EA3] leading-[1.7] pt-1">
              Core languages, frameworks, and foundational practices I rely on
              to structure and build modern web applications.
            </p>
          </div>

          {/* Right Categorized Stack Rows */}
          <div className="lg:col-span-8 border-t border-[#1C1C1C]">
            {categories.map((category) => (
              <div
                key={category.number}
                className="py-8 sm:py-10 border-b border-[#1C1C1C] grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-8 items-start"
              >
                {/* Category Index & Title */}
                <div className="sm:col-span-4 flex items-baseline gap-3">
                  <span className="font-mono text-xs font-bold text-[#800020]">
                    {category.number}
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-[#F2F0ED]">
                    {category.title}
                  </h3>
                </div>

                {/* Technology Badges with Package Logos */}
                <div className="sm:col-span-8 flex flex-wrap gap-2.5">
                  {category.items.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <div
                        key={item.name}
                        className="inline-flex items-center gap-2.5 bg-[#1C1C1C] border border-[#1C1C1C] hover:border-[#800020] px-4 py-2.5 rounded-xl text-sm font-medium text-[#F2F0ED] transition-colors duration-200"
                      >
                        {IconComponent ? (
                          <IconComponent
                            className={`w-4 h-4 shrink-0 ${item.iconColor}`}
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#800020]"
                          />
                        )}
                        <span>{item.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
