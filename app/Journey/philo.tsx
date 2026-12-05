import React from "react";
import Link from "next/link";

export default function Philo() {
  return (
    <section
      id="learning-philosophy"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] py-28 sm:py-36 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-10 sm:mb-12">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3]">
            04 — Learning Philosophy
          </span>
        </div>

        <blockquote className="border-l-2 border-[#800020] pl-6 sm:pl-10 py-2 max-w-5xl mb-16">
          <p className="text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#F2F0ED]">
            &ldquo;I don&apos;t need to know everything to start building.{" "}
            <span className="text-[#800020]">
              I need to keep building to learn more.&rdquo;
            </span>
          </p>
        </blockquote>

        <div className="pt-8 border-t border-[#1C1C1C] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#9A9EA3]">
            Denzel Derrick's Development Journey
          </span>

          <div className="flex items-center gap-6 text-sm font-semibold">
            <Link
              href="/#work"
              className="text-[#F2F0ED] hover:text-[#800020] transition-colors"
            >
              View Projects
            </Link>
            <Link
              href="/#contact"
              className="text-[#800020] hover:underline transition-all"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
