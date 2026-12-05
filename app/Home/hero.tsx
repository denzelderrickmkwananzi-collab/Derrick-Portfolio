"use client";

import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Palette,
  Code2,
  Calendar,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const roles = [
  {
    id: "frontend",
    label: "Frontend Developer",
    icon: Palette,
    idleBg: "bg-surface-subtle text-text-secondary",
    activeIconColor: "text-accent",
    prefix:
      "I build responsive, user-friendly web interfaces using HTML, CSS, JavaScript, React, and Tailwind CSS, with a focus on clean layouts, thoughtful design, and experiences that",
    bold: "feel as good as they look.",
  },
  {
    id: "fullstack",
    label: "Full-Stack Developer",
    icon: Sparkles,
    idleBg: "bg-surface-subtle text-text-secondary",
    activeIconColor: "text-accent",
    prefix:
      "I enjoy bringing frontend and backend development together, working with APIs, databases, application logic, and modern web technologies to turn ideas into",
    bold: "functional digital solutions.",
  },
  {
    id: "developer",
    label: "Software Developer",
    icon: Code2,
    idleBg: "bg-surface-subtle text-text-secondary",
    activeIconColor: "text-accent",
    prefix:
      "I'm passionate about solving problems through code, exploring new technologies, building practical projects, and continuously improving my development skills to create software that",
    bold: "serves a real purpose.",
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const x = ((e.clientX / window.innerWidth) - 0.5) * 24;
      const y = ((e.clientY / window.innerHeight) - 0.5) * 24;
      setPupilOffset({ x, y });
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  const activeRole = roles[activeIndex];
  const leftRole = roles[(activeIndex - 1 + roles.length) % roles.length];
  const rightRole = roles[(activeIndex + 1) % roles.length];
  const ActiveIcon = activeRole.icon;

  return (
    <section className="min-h-screen bg-bg-primary text-text-primary font-sans flex flex-col justify-center gap-12 sm:gap-16 py-12 relative overflow-hidden">

      <main className="max-w-3xl mx-auto px-6 text-center">
        <p className="text-[18px] font-medium text-text-secondary mb-2 flex items-center justify-center gap-1.5">
          <span>...</span>
          <span>Hello, there</span>
        </p>

        <h1 className="text-[60px] sm:text-[76px] md:text-[88px] font-extrabold tracking-[-0.04em] leading-[1.04] text-text-primary mb-5">
          I&apos;m Denzel
        </h1>

        <div className="flex items-center justify-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => setActiveIndex((activeIndex - 1 + roles.length) % roles.length)}
            aria-label={`Show ${leftRole.label}`}
            className={`w-10 h-10 rounded-xl ${leftRole.idleBg} flex items-center justify-center transition-all duration-300 hover:scale-105 cursor-pointer shrink-0`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            key={activeRole.id}
            className="inline-flex items-center gap-2.5 bg-bg-surface border border-border-subtle shadow-[0_4px_14px_rgba(0,0,0,0.04)] px-5 py-2.5 rounded-2xl text-[20px] font-semibold text-text-primary transition-all duration-300"
          >
            <span>{activeRole.label}</span>
          </div>

          <button
            type="button"
            onClick={() => setActiveIndex((activeIndex + 1) % roles.length)}
            aria-label={`Show ${rightRole.label}`}
            className={`w-10 h-10 rounded-xl ${rightRole.idleBg} flex items-center justify-center transition-all duration-300 hover:scale-105 cursor-pointer shrink-0`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[14px] sm:text-[20px] text-text-secondary mb-8">
          {activeRole.prefix}{" "}
          <strong className="font-bold text-text-primary">{activeRole.bold}</strong>
        </p>

        <div>
          <a
            href="/Contact"
            className="inline-flex items-center gap-2.5 bg-accent hover:bg-accent-hover text-accent-foreground text-[20px] font-semibold px-7 py-3.5 rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.12)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span>Book a Free Meeting</span>
          </a>
        </div>
      </main>

      <div className="relative z-10 flex items-center justify-center gap-3 pointer-events-none">
        {[0, 1].map((eye) => (
          <div
            key={eye}
            className="w-[132px] h-[132px] sm:w-[156px] sm:h-[156px] bg-[var(--text-primary)] border-[5px] border-[var(--text-primary)] rounded-full relative overflow-hidden flex items-center justify-center"
          >
            <div
              className="w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] bg-[var(--bg-primary)] rounded-full relative transition-transform duration-100 ease-out"
              style={{
                transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)`,
              }}
            >
              <span className="w-3 h-3 bg-[var(--text-primary)] rounded-full absolute top-3.5 left-3.5" />
            </div>
          </div>
        ))}
      </div>

      <a
        href="#contact"
        aria-label="Message Denzel"
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-accent hover:bg-accent-hover text-accent-foreground shadow-lg flex items-center justify-center transition-transform hover:scale-105 z-50"
      >
        <MessageSquare className="w-5 h-5 fill-white" />
      </a>
    </section>
  );
}
