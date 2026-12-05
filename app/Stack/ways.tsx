"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  FolderOpen,
  FileCode2,
  CheckCircle2,
  Terminal,
  Clock,
  Sparkles,
} from "lucide-react";
import { engagementTiers } from "../components/services";

export default function Ways() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = engagementTiers[activeIndex];

  return (
    <section
      id="ways-to-work"
      className="w-full bg-bg-primary text-text-primary font-sans py-24 px-6 md:px-10"
    >
      <div className="max-w-5xl mx-auto">

        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-4xl sm:text-[42px] font-bold tracking-[-0.03em] text-text-primary mb-2.5">
            Ways to Work Together
          </h2>
          <p className="text-[14px] sm:text-[15px] text-text-secondary">
            Different stages. One engineering partner to bring your product to
            life.
          </p>
        </div>

        <div className="rounded-[26px] overflow-hidden bg-bg-surface border border-border-subtle shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
       
          <div className="bg-surface-subtle border-b border-border-subtle px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
        
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-border-subtle" />
              <span className="w-3 h-3 rounded-full bg-[#800020] border border-border-subtle" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-border-subtle" />
              <span className="ml-3 text-xs font-mono text-text-secondary hidden sm:inline">
                denzel.dev / engagement-models
              </span>
            </div>
            
            <nav
              aria-label="Engagement workflow steps"
              className="flex items-center gap-1.5 bg-bg-surface p-1 rounded-full border border-border-subtle shadow-2xs"
            >
              {engagementTiers.map((tier, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <React.Fragment key={tier.slug}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                        isActive
                          ? "bg-accent text-accent-foreground shadow-xs"
                          : "text-text-secondary hover:text-text-primary hover:bg-surface-subtle"
                      }`}
                    >
                      {tier.tabLabel}
                    </button>
                    {idx < engagementTiers.length - 1 && (
                      <span className="text-xs text-text-secondary px-0.5">→</span>
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          </div>

          <div className="bg-bg-primary border-b border-border-subtle flex overflow-x-auto">
            {engagementTiers.map((tier, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={tier.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center gap-2 px-5 py-3 text-xs font-mono border-r border-border-subtle transition-all cursor-pointer shrink-0 ${
                    isActive
                      ? "bg-bg-surface text-text-primary font-bold border-t-2 border-t-accent"
                      : "text-text-secondary hover:text-text-primary hover:bg-bg-surface/60"
                  }`}
                >
                  <FileCode2
                    className={`w-3.5 h-3.5 ${
                      isActive ? "text-accent" : "text-text-secondary"
                    }`}
                  />
                  <span>{tier.fileName}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 bg-bg-surface">
           
            <aside className="hidden md:flex md:col-span-4 bg-bg-primary/80 border-r border-border-subtle p-6 flex-col justify-between font-mono text-xs">
              <div>
                <div className="flex items-center gap-2 text-text-primary font-bold mb-3.5">
                  <FolderOpen className="w-4 h-4 text-accent" />
                  <span>ways-to-work/</span>
                </div>

                <ul className="space-y-1.5 pl-2.5 border-l-2 border-border-subtle">
                  {engagementTiers.map((tier, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <li key={tier.slug}>
                        <button
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={`w-full text-left flex items-center justify-between px-3 py-2 rounded-xl transition-all cursor-pointer ${
                            isActive
                              ? "bg-accent text-accent-foreground font-semibold shadow-xs"
                              : "text-text-secondary hover:text-text-primary hover:bg-surface-subtle/60"
                          }`}
                        >
                          <span className="truncate">{tier.fileName}</span>
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded ${
                              isActive
                                ? "bg-accent-foreground/20 text-accent-foreground"
                                : "text-text-secondary"
                            }`}
                          >
                            {tier.number}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-border-subtle space-y-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                  <Sparkles className="w-3 h-3 text-accent" />
                  Active Route
                </span>
                <div className="bg-bg-surface text-text-primary font-semibold px-3.5 py-2.5 rounded-xl text-[11px] truncate border border-border-subtle shadow-2xs">
                  {`/work/${current.slug}`}
                </div>
              </div>
            </aside>

            <div className="md:col-span-8 p-7 sm:p-10 flex flex-col justify-between">
              <div>
               
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <span className="font-mono text-xs font-medium text-accent bg-surface-subtle px-3 py-1 rounded-full">
                    {`// ${current.number}. ${current.audience}`}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary bg-surface-subtle px-3 py-1 rounded-full">
                    <Clock className="w-3.5 h-3.5 text-accent" />
                    {current.timeline}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight mb-3.5">
                  <span className="text-accent font-mono mr-2">
                    {current.number}.
                  </span>
                  {current.title}
                </h3>

                <p className="text-[15px] text-text-secondary leading-[1.7] mb-7">
                  {current.description}
                </p>

                <div className="bg-bg-primary rounded-2xl p-5 sm:p-6 border border-border-subtle mb-8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-text-secondary mb-3.5">
                    Included Deliverables
                  </p>
                  <ul className="space-y-3">
                    {current.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-medium text-text-primary"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-border-subtle">
                <div className="flex items-center gap-2 text-xs font-mono text-text-secondary bg-surface-subtle px-3.5 py-2 rounded-lg">
                  <Terminal className="w-3.5 h-3.5 text-accent" />
                  <span>{`route: /work/${current.slug}`}</span>
                </div>

                <Link
                  href={`/work/${current.slug}`}
                  className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-accent-foreground font-semibold text-sm px-6 py-3.5 rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.12)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}