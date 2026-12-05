import React from "react";
import Link from "next/link";
import { FaFolderOpen } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { projectsData } from "./projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="w-full bg-[#0B0B0B] text-[#F2F0ED] border-b border-[#1C1C1C] py-24 sm:py-32 px-6 md:px-12 lg:px-20 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 mb-14 border-b border-[#1C1C1C]">
          <div>
            <span className="block text-xs font-mono uppercase tracking-[0.2em] text-[#9A9EA3] mb-3">
              Selected Work
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#F2F0ED]">
              Featured <span className="text-[#800020]">Projects.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-[#9A9EA3] max-w-md leading-relaxed">
            A collection of ideas shaped into functional web applications—built
            to solve real problems and sharpen my development skills.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project) => (
            <article
              key={project.number}
              className="group bg-[#1C1C1C] border border-[#1C1C1C] hover:border-[#800020] rounded-2xl p-7 flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                
                <div className="flex items-center justify-between mb-7">
                  <FaFolderOpen className="w-8 h-8 text-[#800020]" />

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} GitHub Repository`}
                    className="text-[#9A9EA3] hover:text-[#800020] transition-colors p-1"
                  >
                    <SiGithub className="w-5 h-5" />
                  </a>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-[#F2F0ED] mb-3">
                  {project.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#9A9EA3] leading-[1.65] mb-6">
                  {project.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#1C1C1C]/80 flex items-center justify-between gap-4">
                <Link
                  href={`/Projects/${project.slug}`}
                  className="inline-flex items-center justify-center bg-[#800020] hover:bg-[#680C1C] text-[#F2F0ED] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg transition-colors"
                >
                  Read more
                </Link>

                <span className="font-mono text-[11px] text-[#9A9EA3]">
                  {project.techStack}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[#1C1C1C] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="text-xs font-mono uppercase tracking-wider text-[#9A9EA3]">
            More repositories &amp; experiments available on GitHub
          </span>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#F2F0ED] hover:text-[#800020] transition-colors"
          >
            <span>Browse All Repositories</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
