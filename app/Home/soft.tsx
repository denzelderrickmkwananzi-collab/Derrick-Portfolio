"use client";

import React from "react";

const softSkills = [
  "Problem-Solving Mindset",
  "Creative Thinking",
  "Attention to Detail",
  "Continuous Learning",
  "Adaptability",
  "User-Centered Empathy",
  "Clear Communication",
  "Collaborative Teamwork",
];

export default function Soft() {
  // Duplicate array so the infinite horizontal scroll loops seamlessly
  const tickerItems = [...softSkills, ...softSkills];

  return (
    <section
      id="soft-skills"
      className="w-full bg-bg-primary text-text-primary font-sans py-16 overflow-hidden"
    >
      {/* Centered Heading & Subheading */}
      <div className="max-w-3xl mx-auto px-6 text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-text-primary mb-2">
          Core Soft Skills
        </h2>
        <p className="text-[14px] sm:text-[15px] text-text-secondary">
          The mindset and interpersonal strengths behind how I build and
          collaborate.
        </p>
      </div>

      {/* Horizontal Marquee Strip (Exact Video Style with Hairline Borders & Edge Fade) */}
      <div className="relative w-full border-y border-border-subtle bg-bg-surface/60 py-5 overflow-hidden group">
        {/* Left & Right Soft Gradient Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-bg-primary to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-bg-primary to-transparent z-10" />

        {/* Scrolling Track (Pauses on Hover) */}
        <div className="flex w-max items-center animate-soft-skills-marquee group-hover:[animation-play-state:paused]">
          {tickerItems.map((skill, index) => (
            <div key={`${skill}-${index}`} className="flex items-center">
              <span className="text-[14px] sm:text-[15px] font-medium text-text-secondary whitespace-nowrap px-5 sm:px-7 tracking-tight">
                {skill}
              </span>
              <span
                aria-hidden="true"
                className="text-xs font-normal text-[#800020] select-none"
              >
                +
              </span>
            </div>
          ))}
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
