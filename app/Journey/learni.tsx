"use client";

import React, { useState } from "react";
import { currentlyLearningList, LearningStatus } from "@/app/Journey/learn";

const statusFilters: ("All" | LearningStatus)[] = [
  "All",
  "In Progress",
  "Practicing",
  "Next Up",
];

export default function Learning() {
  const [selectedStatus, setSelectedStatus] = useState<"All" | LearningStatus>(
    "All"
  );

  const filteredItems =
    selectedStatus === "All"
      ? currentlyLearningList
      : currentlyLearningList.filter((item) => item.status === selectedStatus);

  return (
    <section
      id="currently-learning"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-24 sm:py-32 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 mb-12 border-b border-[#1C1C1C]">
          <div className="space-y-4">
            <span className="block text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3]">
              03 — Active Focus
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F2F0ED]">
              Currently <span className="text-[#800020]">Learning.</span>
            </h2>

            <p className="text-base text-[#9A9EA3] leading-[1.7] max-w-xl">
              A live log of the technologies and architectural concepts I am
              actively studying and applying in my projects right now.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter learning topics by status"
            className="flex flex-wrap items-center gap-2"
          >
            {statusFilters.map((status) => {
              const isActive = selectedStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedStatus(status)}
                  className={`px-4 py-2 rounded-full text-xs font-mono transition-colors cursor-pointer border ${
                    isActive
                      ? "bg-[#800020] text-[#F2F0ED] border-[#800020] font-bold"
                      : "bg-transparent text-[#9A9EA3] border-[#1C1C1C] hover:border-[#9A9EA3] hover:text-[#F2F0ED]"
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredItems.map((item, index) => (
            <article
              key={item.id}
              className="border border-[#1C1C1C] hover:border-[#800020] rounded-2xl p-6 sm:p-8 transition-colors duration-200 flex flex-col justify-between"
            >
              <div>
                
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="font-mono text-xs text-[#9A9EA3]">
                    {String(index + 1).padStart(2, "0")} / {item.category}
                  </span>

                  <span
                    className={`font-mono text-[11px] px-3 py-1 rounded-full border ${
                      item.status === "In Progress"
                        ? "border-[#800020]/50 text-[#800020]"
                        : "border-[#1C1C1C] text-[#9A9EA3]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F2F0ED] mb-3">
                  {item.topic}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#9A9EA3] leading-[1.65]">
                  {item.focusNote}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#1C1C1C] flex items-center justify-between text-xs font-mono text-[#9A9EA3]">
                <span>Status Log</span>
                <span>Updated {item.updatedAt}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
