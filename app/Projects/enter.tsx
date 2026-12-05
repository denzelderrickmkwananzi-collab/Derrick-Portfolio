"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Enter() {
  const containerRef = useRef<HTMLDivElement>(null);


  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scale = useTransform(scrollYProgress, [0.1, 0.85], [0.05, 38]);
  const centerOpacity = useTransform(
    scrollYProgress,
    [
  0, 0.02, 0.04, 0.06, 0.08, 0.10,
  0.12, 0.14, 0.16, 0.18, 0.20,
  0.22, 0.24, 0.26, 0.28, 0.30,
  0.32, 0.34, 0.36, 0.38, 0.40,
  0.42, 0.44, 0.46, 0.48, 0.50,
  0.52, 0.54, 0.56, 0.58, 0.60,
  0.62, 0.64, 0.66, 0.68, 0.70,
  0.72, 0.74, 0.76, 0.78, 0.80,
  0.82, 0.84, 0.86, 0.88, 0.90,
  0.92, 0.94, 0.96, 0.98, 1
],
    [0.25, 1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0.5, 0.25, 0]
  );

  const topLineX = useTransform(scrollYProgress, [0, 0.45], ["0%", "-35%"]);
  const bottomLineX = useTransform(scrollYProgress, [0, 0.45], ["0%", "35%"]);
  const flankingOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-[220vh] bg-[#0B0B0B] text-[#F2F0ED]"
    >
      
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        <motion.div
          style={{ x: topLineX, opacity: flankingOpacity }}
          className="absolute top-16 sm:top-20 left-6 sm:left-14 z-10 pointer-events-none"
        >
          <p className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-[#800020] leading-none">
            BEHIND THE CODE.
          </p>
        </motion.div>

        <motion.div
          style={{ x: bottomLineX, opacity: flankingOpacity }}
          className="absolute bottom-16 sm:bottom-20 right-6 sm:right-14 z-10 pointer-events-none text-right"
        >
          <p className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-[#800020] leading-none">
            BEYOND THE IDEA.
          </p>
        </motion.div>

        <motion.div
          style={{ scale, opacity: centerOpacity }}
          className="relative z-20 text-center select-none pointer-events-none will-change-transform"
        >
          <h2 className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tighter leading-[0.88] text-[#F2F0ED]">
            ENTER
            <br />
            PROJECTS
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
