import React from "react";
import { FaEnvelope, FaLinkedinIn } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact-hero"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-28 sm:py-36 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Eyebrow */}
        <div className="mb-10 sm:mb-14">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3]">
            01 — Contact
          </span>
        </div>

        {/* Large Editorial Display Heading */}
        <h1 className="text-5xl sm:text-7xl lg:text-[108px] font-black uppercase tracking-[-0.04em] leading-[0.95] text-[#F2F0ED] mb-12 sm:mb-16">
          LET&apos;S BUILD <br className="hidden sm:block" />
          SOMETHING <span className="text-[#800020]">USEFUL.</span>
        </h1>

        {/* Asymmetric Split Description & Action Buttons */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8 border-t border-[#1C1C1C] items-start">
          <div className="lg:col-span-6">
            <p className="text-lg sm:text-xl md:text-[22px] font-normal text-[#F2F0ED]/95 leading-[1.6] max-w-xl">
              Have an opportunity, idea or project in mind? I&apos;m open to
              conversations, collaborations and opportunities to grow as a
              developer.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-wrap lg:justify-end items-center gap-4">
            <a
              href="mailto:denzel@example.com"
              className="inline-flex items-center justify-center gap-2.5 bg-[#800020] hover:bg-[#680C1C] text-[#F2F0ED] font-bold text-sm sm:text-base px-7 py-4 rounded-full transition-colors"
            >
              <FaEnvelope className="w-4 h-4" />
              <span>Send Me an Email</span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-transparent hover:bg-[#1C1C1C]/50 text-[#F2F0ED] border border-[#1C1C1C] hover:border-[#800020] font-semibold text-sm sm:text-base px-7 py-4 rounded-full transition-colors"
            >
              <FaLinkedinIn className="w-4 h-4 text-[#0A66C2]" />
              <span>Let&apos;s Connect on LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
