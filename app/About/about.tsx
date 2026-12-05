"use client";

import React, { useState } from "react";
import {
  MapPin,
  Calendar,
  ArrowUpRight,
  Code2,
  GraduationCap,
  Palette,
  Megaphone,
  Layers,
  Terminal,
  Globe,
  Layout,
  TrendingUp,
} from "lucide-react";

interface FlipCardData {
  id: string;
  category: "Development" | "Design" | "Marketing";
  brandName: string;
  brandSub?: string;
  brandColor: string;
  brandIcon: React.ElementType;
  frontTitle: string;
  frontOrg: string;
  location: string;
  period: string;
  frontSummary: React.ReactNode;
  footerLabel: string;
  footerIcons: React.ElementType[];
  backSummary: string;
  backTags: string[];
  ctaLabel: string;
  ctaHref: string;
}

const cards: FlipCardData[] = [
  {
    id: "about-me",
    category: "Development",
    brandName: "Denzel.",
    brandSub: "Derrick",
    brandColor: "text-accent",
    brandIcon: Code2,
    frontTitle: "Junior Full-Stack Developer",
    frontOrg: "Denzel Derrick Mkwananzi",
    location: "Zimbabwe",
    period: "Present",
    frontSummary: (
      <>
        Curious mind and creative thinker building{" "}
        <strong className="font-semibold text-text-primary">
          meaningful digital solutions
        </strong>
        . Focused on{" "}
        <strong className="font-semibold text-text-primary">
          frontend craft
        </strong>{" "}
        and reliable{" "}
        <strong className="font-semibold text-text-primary">
          backend architecture
        </strong>
        .
      </>
    ),
    footerLabel: "Core Focus",
    footerIcons: [Code2, Layers, Terminal, Globe],
    backSummary:
      "My journey in technology is driven by curiosity and a desire to understand how things work behind the screen—turning complex ideas into responsive web experiences.",
    backTags: ["Full-Stack Development", "Continuous Learner"],
    ctaLabel: "View My Work",
    ctaHref: "#work",
  },
  {
    id: "uncommon",
    category: "Development",
    brandName: "Uncommon",
    brandSub: ".org",
    brandColor: "text-accent",
    brandIcon: GraduationCap,
    frontTitle: "Software Engineering Fellow",
    frontOrg: "Uncommon.org Bootcamp",
    location: "Victoria Falls, ZW",
    period: "2026 - Present",
    frontSummary: (
      <>
        Building full-stack web applications using{" "}
        <strong className="font-semibold text-text-primary">
          React, Next.js, and Node.js
        </strong>
        . Collaborating on{" "}
        <strong className="font-semibold text-text-primary">
          live community projects
        </strong>{" "}
        and modern development workflows.
      </>
    ),
    footerLabel: "Tech Stack",
    footerIcons: [Terminal, Code2, Layers, Globe],
    backSummary:
      "Hands-on software engineering training focused on clean code, version control with GitHub, REST APIs, and deploying scalable web applications.",
    backTags: ["Next.js & React", "Backend APIs"],
    ctaLabel: "Explore Projects",
    ctaHref: "#work",
  },
  {
    id: "ui-ux",
    category: "Design",
    brandName: "UI/UX",
    brandSub: " Design",
    brandColor: "text-accent",
    brandIcon: Palette,
    frontTitle: "Interface & Experience Builder",
    frontOrg: "Product & Web Design",
    location: "Remote / Hybrid",
    period: "2025 - Present",
    frontSummary: (
      <>
        Designing{" "}
        <strong className="font-semibold text-text-primary">
          responsive layouts, wireframes, and interactive components
        </strong>{" "}
        that balance visual polish with everyday usability.
      </>
    ),
    footerLabel: "Design Tools",
    footerIcons: [Palette, Layout, Palette, Layers],
    backSummary:
      "Bridging the gap between design and engineering so every interface feels intuitive, accessible, and consistent across mobile and desktop screens.",
    backTags: ["Figma Prototyping", "Responsive UI"],
    ctaLabel: "See Design Approach",
    ctaHref: "#approach",
  },
  {
    id: "digital-marketing",
    category: "Marketing",
    brandName: "Growth",
    brandSub: " & Web",
    brandColor: "text-accent",
    brandIcon: Megaphone,
    frontTitle: "Digital Marketing & Strategy",
    frontOrg: "User-Centered Products",
    location: "Remote",
    period: "2025 - Present",
    frontSummary: (
      <>
        Applying{" "}
        <strong className="font-semibold text-text-primary">
          SEO fundamentals, audience positioning, and clear messaging
        </strong>{" "}
        to ensure web products reach and engage the right users.
      </>
    ),
    footerLabel: "Focus Areas",
    footerIcons: [TrendingUp, Globe, Megaphone, Layout],
    backSummary:
      "Combining technical development with digital marketing insight helps me build websites that are not only functional, but relevant to real users.",
    backTags: ["SEO & Analytics", "Product Positioning"],
    ctaLabel: "Get In Touch",
    ctaHref: "#contact",
  },
];

const tabs = ["All", "Development", "Design", "Marketing"] as const;

export default function About() {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");
  const visibleCards =
    activeTab === "All"
      ? cards
      : cards.filter((card) => card.category === activeTab);

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="about"
      className="bg-bg-primary text-text-primary font-sans py-20 px-6 md:px-10"
    >
        <div className="max-w-3xl mx-auto">
        
        <h2 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-text-primary mb-3.5">
          The Mind Behind the Code
        </h2>

        <p className="text-[15px] sm:text-base text-text-secondary font-normal mb-11">
          A closer look at my mindset, my journey into software development, and the passion behind every project I build.
        </p>

        <div
          role="tablist"
          aria-label="Career Experience Categories"
          className="inline-flex flex-wrap items-center justify-center gap-5 mb-8"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab;

            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-full text-[13.5px] font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-accent text-accent-foreground shadow-[0_2px_8px_rgba(0,0,0,0.12)]"
                    : "bg-bg-surface text-text-primary hover:bg-surface-subtle shadow-[0_1px_4px_rgba(0,0,0,0.02)]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>
      <div className="max-w-[1160px] mx-auto">
    
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCards.map((card) => {
            const isFlipped = !!flippedIds[card.id];
            const BrandIcon = card.brandIcon;

            return (
              <div
                key={card.id}
                onClick={() => toggleFlip(card.id)}
                className="group h-[290px] sm:h-[275px] [perspective:1200px] cursor-pointer"
              >
                <div
                  className={`relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] ${
                    isFlipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                 
                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] bg-bg-surface rounded-[22px] border border-border-subtle shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_28px_rgba(0,0,0,0.05)] transition-shadow p-7 sm:p-8 flex flex-col justify-between">
                    <div>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <BrandIcon className={`w-5 h-5 ${card.brandColor}`} />
                          <span className="text-[26px] font-extrabold tracking-tight text-text-primary">
                            {card.brandName}
                            {card.brandSub && (
                              <span className={card.brandColor}>
                                {card.brandSub}
                              </span>
                            )}
                          </span>
                        </div>
                        <span className="text-[#800020] text-[15px] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          Click to flip
                        </span>
                      </div>

                      <h3 className="text-[16px] font-bold text-text-primary leading-snug">
                        {card.frontTitle}
                      </h3>

                     
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-text-secondary mt-1 mb-4">
                        <span className="font-medium text-text-secondary">
                          {card.frontOrg}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-text-secondary" />
                          {card.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-text-secondary" />
                                                    {card.period}
                        </span>
                      </div>
                      
                      <p className="text-[13.5px] text-text-secondary leading-[1.6] line-clamp-3">
                        {card.frontSummary}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 pt-3 border-t border-border-subtle">
                      <span className="text-[11.5px] font-medium text-text-secondary shrink-0">
                        {card.footerLabel}
                      </span>
                      <div className="flex items-center gap-2.5">
                        {card.footerIcons.map((IconItem, idx) => (
                          <span
                            key={idx}
                            className="w-6 h-6 rounded-full bg-surface-subtle border border-border-subtle flex items-center justify-center text-text-primary"
                          >
                            <IconItem className="w-3 h-3" />
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-bg-surface rounded-[22px] border border-border-subtle shadow-[0_10px_28px_rgba(0,0,0,0.05)] p-7 sm:p-8 flex flex-col justify-between">
                    <div>

                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <BrandIcon className={`w-5 h-5 ${card.brandColor}`} />
                          <span className="text-[20px] font-extrabold tracking-tight text-text-primary">
                            {card.brandName}
                            {card.brandSub && (
                              <span className={card.brandColor}>
                                {card.brandSub}
                              </span>
                            )}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1 text-[12px] text-text-secondary">
                          <MapPin className="w-3.5 h-3.5 text-text-secondary" />
                          {card.location}
                        </span>
                      </div>

                      <p className="text-[13.5px] text-text-secondary leading-[1.65] mb-4">
                        {card.backSummary}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        {card.backTags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-surface-subtle text-text-primary text-[11.5px] font-medium px-3 py-1 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <a
                        href={card.ctaHref}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 bg-surface-subtle hover:bg-accent text-text-primary hover:text-accent-foreground text-[12px] font-semibold px-4 py-2 rounded-full transition-colors"
                      >
                        <span>{card.ctaLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#work"
            className="inline-flex items-center justify-center bg-bg-surface hover:bg-accent hover:text-accent-foreground text-text-primary border border-border-subtle text-[13px] font-semibold px-6 py-3 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.02)] transition-colors"
          >
            View My Projects
          </a>
        </div>
      </div>
    </section>
  );
}
