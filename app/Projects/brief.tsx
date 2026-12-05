"use client";

import React from "react";
import { motion } from "framer-motion";

const PROJECT_PILLARS = [
  {
    number: "01",
    title: "IDEAS INTO REALITY",
    description:
      "Every project starts with an idea. Here's how I turn concepts into interactive digital experiences.",
  },
  {
    number: "02",
    title: "BUILT TO SOLVE",
    description:
      "From creative concepts to practical applications, each project explores new ways to solve problems through technology.",
  },
  {
    number: "03",
    title: "ALWAYS EXPERIMENTING",
    description:
      "Different ideas, different challenges, new things learned. Every build adds something to my developer journey.",
  },
];

export default function Intro() {
  return (
    <section
      id="projects-philosophy"
      className="bg-[#0B0B0B] text-[#F2F0ED] py-24 sm:py-32 px-6 border-t border-[#1C1C1C]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-4">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#800020]">
              Selected Work &amp; Approach
            </span>

            <h2 className="text-5xl sm:text-6xl xl:text-7xl font-black uppercase tracking-tight leading-[0.95] text-[#F2F0ED]">
              WHY
              <br />
              <span className="text-[#800020]">I BUILD</span>
              <br />
              PROJECTS.
            </h2>

            <div className="w-16 h-1 bg-[#800020] rounded-full pt-1" />
          </div>

          <div className="lg:col-span-7 space-y-24 sm:space-y-36 lg:pt-6 lg:pb-16">
            {PROJECT_PILLARS.map((item) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.45 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="space-y-4 max-w-xl"
              >
                
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[#800020]">
                    {item.number}
                  </span>
                  <span className="h-px w-8 bg-[#1C1C1C]" />
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-[#800020] leading-tight">
                  {item.title}
                </h3>

                <p className="text-base sm:text-lg text-[#9A9EA3] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
