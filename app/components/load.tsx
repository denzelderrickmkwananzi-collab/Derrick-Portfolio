"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Only show once per browser session so internal navigation stays snappy
    const hasLoaded = sessionStorage.getItem("denzel_portfolio_loaded");
    if (hasLoaded) {
      setIsLoading(false);
      return;
    }

    const duration = 5000;
    const startedAt = performance.now();
    let completionTimer: ReturnType<typeof setTimeout> | undefined;

    const timer = setInterval(() => {
      const elapsed = performance.now() - startedAt;
      const nextProgress = Math.min((elapsed / duration) * 100, 100);
      setProgress(nextProgress);

      if (nextProgress === 100) {
        clearInterval(timer);
        completionTimer = setTimeout(() => {
          setIsLoading(false);
          sessionStorage.setItem("denzel_portfolio_loaded", "true");
        }, 250);
      }
    }, 16);

    return () => {
      clearInterval(timer);
      if (completionTimer) clearTimeout(completionTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0B0B] text-[#F2F0ED]"
        >
          {/* Rotating Ring + Brand Monogram */}
          <div className="relative flex items-center justify-center w-28 h-28">
            {/* Static Subtle Track */}
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#1C1C1C"
                strokeWidth="3"
              />
            </svg>

            {/* Spinning Mustard Gold Arc */}
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#800020"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="90 180"
              />
            </motion.svg>

            {/* Center Monogram */}
            <span className="text-2xl font-extrabold tracking-tight text-[#F2F0ED]">
              D<span className="text-[#800020]">.</span>
            </span>
          </div>

          {/* Live Percentage & Status */}
          <div className="mt-6 text-center space-y-1">
            <p className="font-mono text-xs tracking-widest text-[#800020]">
              {Math.round(progress)}%
            </p>
            <p className="text-xs text-[#9A9EA3] tracking-wide">
              Loading portfolio...
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
