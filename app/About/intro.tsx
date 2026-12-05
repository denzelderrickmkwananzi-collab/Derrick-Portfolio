import "react";
import Link from "next/link";
import { SiGithub} from "react-icons/si";
import { FaLinkedinIn} from "react-icons/fa";

export default function AboutIntro() {
  return (
    <section
      id="hero"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-24 sm:py-32 lg:py-40 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-12 border-b border-[#1C1C1C]">
          <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-[#800020] font-semibold">
            Junior Software Developer
          </span>

          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#1C1C1C] text-xs font-mono text-[#F2F0ED]">
            <span className="w-2 h-2 rounded-full bg-[#800020]" />
            <span>Open to Junior Roles &amp; Collaborations</span>
          </div>
        </div>

        <p className="text-base sm:text-lg font-medium text-[#9A9EA3] mb-4">
          Denzel Derrick Mkwananzi
        </p>

        <h1 className="text-4xl sm:text-6xl lg:text-[74px] font-extrabold tracking-[-0.035em] leading-[1.05] text-[#F2F0ED] max-w-5xl mb-10">
          Building purposeful digital experiences through{" "}
          <span className="text-[#800020]">
            code, creativity and continuous learning.
          </span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8 border-t border-[#1C1C1C] items-start">
        
          <div className="lg:col-span-6">
            <p className="text-base sm:text-lg text-[#9A9EA3] leading-[1.75] max-w-xl">
              I develop responsive frontend interfaces and functional backend
              systems, turning practical ideas into clean, reliable web
              applications while sharpening my craft with every build.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col sm:flex-row lg:justify-end items-start sm:items-center gap-4">
            <Link
              href="#projects"
              className="inline-flex items-center justify-center bg-[#800020] hover:bg-[#680C1C] text-[#F2F0ED] font-bold text-sm sm:text-base px-7 py-3.5 rounded-full transition-colors"
            >
              View Projects
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center justify-center bg-transparent hover:bg-[#1C1C1C]/50 text-[#F2F0ED] border border-[#1C1C1C] font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full transition-colors"
            >
              Contact Me
            </Link>

            <div className="flex items-center gap-2.5 sm:pl-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="w-11 h-11 rounded-full border border-[#1C1C1C] hover:border-[#800020] text-[#F2F0ED] hover:text-[#800020] flex items-center justify-center transition-colors"
              >
                <SiGithub className="w-4 h-4" />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="w-11 h-11 rounded-full border border-[#1C1C1C] hover:border-[#800020] text-[#F2F0ED] hover:text-[#800020] flex items-center justify-center transition-colors"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
