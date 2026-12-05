import React from "react";
import Link from "next/link";

export default function Call() {
  return (
    <section
      id="contact"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-24 sm:py-32 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        <span className="block text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3] mb-4">
          04 — Next Step
        </span>

        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.03em] leading-[1.04] text-[#F2F0ED] max-w-4xl mb-6">
          Have a project or opportunity in mind?{" "}
          <span className="text-[#800020]">Let&apos;s build together.</span>
        </h2>

        <p className="text-base sm:text-lg text-[#9A9EA3] leading-[1.7] max-w-xl mb-10">
          I&apos;m open to junior developer roles, internships, and collaborative
          web projects. Reach out directly and I&apos;ll get back to you soon.
        </p>

        {/* Direct Action Links */}
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="mailto:denzel@example.com"
            className="inline-flex items-center justify-center bg-[#800020] hover:bg-[#680C1C] text-[#F2F0ED] font-bold text-sm sm:text-base px-8 py-4 rounded-full transition-colors"
          >
            Send an Email
          </a>

          <Link
            href="#ways-to-work"
            className="inline-flex items-center justify-center bg-transparent hover:bg-[#1C1C1C]/50 text-[#F2F0ED] border border-[#1C1C1C] font-semibold text-sm sm:text-base px-8 py-4 rounded-full transition-colors"
          >
            Ways to Work Together
          </Link>
        </div>
      </div>
    </section>
  );
}
