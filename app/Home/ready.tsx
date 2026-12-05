"use client";

import "react";

export default function Ready() {
  return (
    <section
      id="ready-to-work"
      aria-label="Ready To Work"
      className="relative w-full min-h-[75vh] bg-[#0B0B0B] border-y border-[#1C1C1C] flex items-center justify-center overflow-hidden px-6 select-none"
    >
        
      <div className="animate-throw-blink-cycle flex flex-col items-center justify-center text-center">
        
        <div className="inline-flex items-center gap-2.5 mb-5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#800020]" />
          <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-[#9A9EA3]">
            Available for Opportunities
          </span>
        </div>

        {/* Main Display Text */}
        <h2 className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-[-0.04em] leading-none text-[#F2F0ED]">
          Ready To <span className="text-[#800020]">Work</span>
        </h2>
      </div>

      {/* Custom Keyframe Animation: Thrown In -> Blinks for ~4s -> Vanishes -> Repeats */}
      <style jsx>{`
        @keyframes throwBlinkCycle {
          /* 0% - 8%: Thrown into the center with a slight overshoot */
          0% {
            opacity: 0;
            transform: translateY(110px) scale(0.55) rotate(-4deg);
          }
          6% {
            opacity: 1;
            transform: translateY(-10px) scale(1.05) rotate(1deg);
          }
          9% {
            opacity: 1;
            transform: translateY(0px) scale(1) rotate(0deg);
          }

          /* 10% - 75% (~4 seconds): Blinking state in the center */
          18% {
            opacity: 1;
          }
          23% {
            opacity: 0.2;
          }
          28% {
            opacity: 1;
          }
          38% {
            opacity: 1;
          }
          43% {
            opacity: 0.2;
          }
          48% {
            opacity: 1;
          }
          58% {
            opacity: 1;
          }
          63% {
            opacity: 0.2;
          }
          68% {
            opacity: 1;
          }

          /* 75% - 84%: Vanishes cleanly */
          84% {
            opacity: 0;
            transform: scale(0.92);
          }

          /* 84% - 100%: Blank charcoal pause before the next cycle */
          100% {
            opacity: 0;
            transform: translateY(110px) scale(0.55) rotate(-4deg);
          }
        }

        .animate-throw-blink-cycle {
          animation: throwBlinkCycle 6.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
          will-change: transform, opacity;
        }
      `}</style>
    </section>
  );
}
