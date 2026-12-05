import React from "react";
import {
  FaEnvelope,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaFileDownload,
} from "react-icons/fa";
import { SiGithub } from "react-icons/si";

// Flip this to true once you place your resume PDF inside /public/resume.pdf
const isResumeReady = false;

const contactChannels = [
  {
    label: "Email",
    value: "denzelderrickmkwananzi@gmail.com",
    href: "mailto:denzelderrickmkwananzi@gmail.com",
    actionText: "Write an Email →",
    icon: FaEnvelope,
    external: false,
  },
  {
    label: "GitHub",
    value: "://github.com",
    href: "https://github.com",
    actionText: "View Repositories →",
    icon: SiGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "://linkedin.com",
    href: "https://linkedin.com",
    actionText: "Connect →",
    icon: FaLinkedinIn,
    external: true,
  },
  {
    label: "Location",
    value: "Zimbabwe",
    subNote: "Available for Remote & Local Opportunities",
    icon: FaMapMarkerAlt,
  },
];

export default function ContactInfo() {
  return (
    <section
      id="contact-info"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-24 sm:py-32 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <span className="block text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3]">
              02 — Direct Channels
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F2F0ED]">
              Contact <span className="text-[#800020]">Information.</span>
            </h2>

            <p className="text-base text-[#9A9EA3] leading-[1.7] max-w-md pt-1">
              Whether you want to discuss a junior developer role, collaborate
              on a project, or review my code, you can reach me directly
              through any of these channels.
            </p>
          </div>

          {/* Right Contact Ledger */}
          <div className="lg:col-span-7 border-t border-[#1C1C1C]">
            {contactChannels.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.label}
                  className="py-7 border-b border-[#1C1C1C] flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors duration-200 hover:border-[#800020]"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#1C1C1C] border border-[#1C1C1C] flex items-center justify-center text-[#800020] shrink-0">
                      <IconComponent className="w-4 h-4" />
                    </div>

                    <div>
                      <span className="block font-mono text-xs uppercase tracking-wider text-[#9A9EA3] mb-0.5">
                        {item.label}
                      </span>
                      <p className="text-base sm:text-lg font-bold text-[#F2F0ED]">
                        {item.value}
                      </p>
                    </div>
                  </div>

                  {/* Right Action Link or Location Note */}
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer" : undefined}
                      className="text-lg font-semibold text-[#800020] hover:underline pl-14 sm:pl-0"
                    >
                      {item.actionText}
                    </a>
                  ) : (
                    <span className="text-md font-mono text-[#9A9EA3] pl-14 sm:pl-0">
                      {item.subNote}
                    </span>
                  )}
                </div>
              );
            })}

            {/* Row 05 — Optional Resume / CV Download */}
            <div className="py-7 border-b border-[#1C1C1C] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#1C1C1C] border border-[#1C1C1C] flex items-center justify-center text-[#800020] shrink-0">
                  <FaFileDownload className="w-4 h-4" />
                </div>

                <div>
                  <span className="block font-mono text-xs uppercase tracking-wider text-[#9A9EA3] mb-0.5">
                    Resume / CV
                  </span>
                  <p className="text-base sm:text-lg font-bold text-[#F2F0ED]">
                    Denzel Derrick Mkwananzi — CV
                  </p>
                </div>
              </div>

              {isResumeReady ? (
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center justify-center bg-[#800020] hover:bg-[#680C1C] text-[#F2F0ED] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full transition-colors ml-14 sm:ml-0 w-fit"
                >
                  Download PDF
                </a>
              ) : (
                <span className="inline-flex items-center justify-center border border-[#1C1C1C] text-[#9A9EA3] font-mono text-xs px-4 py-2 rounded-full ml-14 sm:ml-0 w-fit">
                  Available Upon Request
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
