"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUp, Check, Copy, FileText } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Why Me", href: "#why-me" },
  { label: "Journey", href: "#journey" },
  { label: "Stack", href: "#stack" },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const email = "denzel@example.com"; // Replace with your actual email

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-[#0B0B0B] border-t border-[#1C1C1C] text-[#F2F0ED] pt-16 pb-10 px-6">
      <div className="max-w-6xl mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14">
          
          <div className="md:col-span-5 space-y-5">
            <Link
              href="/"
              className="inline-block text-3xl font-bold tracking-tight text-[#F2F0ED]"
            >
              Denzel<span className="text-[#800020]">.</span>
            </Link>

            <p className="text-[#9A9EA3] text-sm leading-relaxed max-w-sm">
              Junior Full-Stack Developer crafting responsive web applications
              and intuitive digital experiences.
            </p>

            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#1C1C1C] border border-[#1C1C1C]">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#800020] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#800020]" />
              </span>
              <span className="text-xs text-[#F2F0ED] leading-snug">
                Based in Zimbabwe • Open to remote &amp; local roles
              </span>
            </div>

            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#1C1C1C] border border-[#1C1C1C]"></div>
              <Link
                href="#contact"
                className="group flex items-center gap-3 px-4 py-2 rounded-xl bg-[#1C1C1C]/90 backdrop-blur-md border border-[#1C1C1C] hover:border-[#800020] shadow-lg transition-all duration-200"
              >
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                <div className="flex items-center gap-2.5 text-xs font-medium tracking-wide text-[#F2F0ED]">
                  <span>Ready for opportunities</span>
                    <span className="text-[#9A9EA3]">+</span>
                    <span className="text-[#9A9EA3] group-hover:text-[#800020] transition-colors">
                    Let&apos;s talk
                  </span>
                </div>
              </Link>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#9A9EA3]">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#F2F0ED] hover:text-[#800020] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#9A9EA3]">
              Connect
            </h3>
            <div className="flex flex-wrap items-center gap-3">
           
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-xl bg-[#1C1C1C] border border-[#1C1C1C] flex items-center justify-center text-[#F2F0ED] hover:border-[#800020] hover:text-[#800020] transition-colors"
              >
                <svg
                  className="w-5 h-5 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </Link>

              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl bg-[#1C1C1C] border border-[#1C1C1C] flex items-center justify-center text-[#F2F0ED] hover:border-[#800020] hover:text-[#800020] transition-colors"
              >
                <svg
                  className="w-5 h-5 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </Link>

              <Link
                href="https://wa.me"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-xl bg-[#1C1C1C] border border-[#1C1C1C] flex items-center justify-center text-[#F2F0ED] hover:border-[#800020] hover:text-[#800020] transition-colors"
              >
                <svg
                  className="w-5 h-5 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
                </svg>
              </Link>

              <Link
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Resume"
                className="w-10 h-10 rounded-xl bg-[#1C1C1C] border border-[#1C1C1C] flex items-center justify-center text-[#F2F0ED] hover:border-[#800020] hover:text-[#800020] transition-colors"
              >
                <FileText className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="rounded-2xl bg-[#1C1C1C] border border-[#1C1C1C] p-6 text-center space-y-4">
              <h3 className="text-base font-semibold text-[#F2F0ED]">
                Get in Touch
              </h3>

              <button
                onClick={handleCopyEmail}
                className="w-full py-2.5 px-4 rounded-xl bg-[#800020] hover:bg-[#680C1C] text-[#F2F0ED] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <div>
                <Link
                  href="#book-meeting"
                  className="inline-block text-sm text-[#F2F0ED] underline underline-offset-4 decoration-[#9A9EA3] hover:text-[#800020] hover:decoration-[#800020] transition-colors"
                >
                  Book a Call
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#1C1C1C] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9A9EA3]">
          <p>© 2026 Denzel Derrick Mkwananzi. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <span>
              Built with <strong className="text-[#F2F0ED]">Next.js</strong>{" "}
              &amp; <strong className="text-[#F2F0ED]">Tailwind CSS</strong>
            </span>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1C1C1C] border border-[#1C1C1C] text-[#F2F0ED] hover:border-[#800020] hover:text-[#800020] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
