"use client";

import "react";
import Link from "next/link";

export default function Available() {
  return (
    <div className="fixed right-5 top-1/2 z-50 hidden -translate-y-1/2 -rotate-[90] sm:block">
      <Link
        href="#contact"
        className="group flex items-center gap-3 px-4 py-2 rounded-full bg-[#1C1C1C]/90 backdrop-blur-md border border-[#1C1C1C] hover:border-[#800020] shadow-lg transition-all duration-200"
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
  );
}
