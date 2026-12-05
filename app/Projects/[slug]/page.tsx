import "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { projectsData } from "../projects";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = projectsData.findIndex((item) => item.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projectsData[currentIndex];
  const prevProject =
    projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <main className="min-h-screen w-full bg-[#0B0B0B] text-white font-sans">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-12 py-10 sm:py-14">
        
        <header className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10">
          
          <Link
            href="/Projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-300 hover:text-white transition-colors"
          >
            <FaArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </Link>

          <nav
            aria-label="Project quick switcher"
            className="flex items-center gap-1.5 bg-[#1C1C1C] border border-white/10 px-2.5 py-1.5 rounded-full"
          >
            {projectsData.map((item) => {
              const isActive = item.slug === project.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/Projects/${item.slug}`}
                  aria-label={`View ${item.title}`}
                  className={`px-3 py-1 rounded-full font-mono text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-[#800020] text-white"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {item.number}
                </Link>
              );
            })}
          </nav>

          <Link
            href={`/Projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-300 hover:text-white transition-colors"
          >
            <span>Next Project</span>
            <FaArrowRight className="w-3.5 h-3.5" />
          </Link>
        </header>

        <section className="text-center max-w-3xl mx-auto pt-14 pb-12">
            
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400 mb-4">
            <span className="text-[#800020] font-bold">{project.number}</span>{" "}
            / {project.category} • {project.year}
          </p>

          <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-extrabold tracking-[-0.03em] leading-[1.05] text-white mb-5">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed mb-8">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#800020] hover:bg-[#680C1C] text-white font-semibold text-sm px-7 py-3.5 rounded-full transition-colors"
              >
                <span>Live Demo</span>
                <FaExternalLinkAlt className="w-3.5 h-3.5" />
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#1C1C1C] hover:bg-[#262626] text-white border border-white/15 hover:border-[#800020] font-semibold text-sm px-7 py-3.5 rounded-full transition-colors"
            >
              <SiGithub className="w-4 h-4" />
              <span>Source Code</span>
            </a>
          </div>
        </section>

        <section aria-label="Project cover preview" className="mb-12">
          <div className="rounded-[24px] p-3 sm:p-5 bg-gradient-to-br from-[#800020] via-[#680C1C] to-[#1C1C1C] border border-white/10">
            <div className="rounded-[16px] overflow-hidden bg-[#1C1C1C] border border-white/10">
            
              <div className="bg-[#141414] px-4 py-3 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#800020]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neutral-600" />
                </div>
                <span className="font-mono text-[11px] text-neutral-400">
                  denzel.dev / projects / {project.slug}
                </span>
                <span className="w-10" />
              </div>

              <div className="relative w-full aspect-[16/9] bg-[#1C1C1C]">
                <Image
                  src={project.coverImage}
                  alt={`${project.title} widescreen preview`}
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">
          <aside className="lg:col-span-4 bg-[#1C1C1C] border border-white/10 rounded-2xl p-7 sm:p-8 h-fit">
            <h2 className="text-xl font-bold text-white mb-6 pb-4 border-b border-white/10">
              Quick Specs
            </h2>

            <dl className="space-y-5">
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-neutral-400 mb-1">
                  Role
                </dt>
                <dd className="text-sm sm:text-base font-semibold text-white">
                  {project.role}
                </dd>
              </div>

              <div className="pt-4 border-t border-white/10">
                <dt className="font-mono text-xs uppercase tracking-wider text-neutral-400 mb-1">
                  Tech Stack
                </dt>
                <dd className="text-sm sm:text-base font-semibold text-white">
                  {project.techStack}
                </dd>
              </div>

              <div className="pt-4 border-t border-white/10">
                <dt className="font-mono text-xs uppercase tracking-wider text-neutral-400 mb-1">
                  Timeline
                </dt>
                <dd className="text-sm sm:text-base font-semibold text-white">
                  {project.timeline}
                </dd>
              </div>

              <div className="pt-4 border-t border-white/10">
                <dt className="font-mono text-xs uppercase tracking-wider text-neutral-400 mb-1">
                  Key Focus
                </dt>
                <dd className="text-sm sm:text-base font-semibold text-white">
                  {project.keyFocus}
                </dd>
              </div>
            </dl>
          </aside>

          <div className="lg:col-span-8 bg-[#1C1C1C] border border-white/10 rounded-2xl p-7 sm:p-10 space-y-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
                <span className="text-[#800020] font-mono mr-2">01.</span>
                The Problem
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-[1.75]">
                {project.problem}
              </p>
            </div>

            <div className="pt-7 border-t border-white/10">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3.5">
                <span className="text-[#800020] font-mono mr-2">02.</span>
                Key Features
              </h2>
              <ul className="space-y-3">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm sm:text-base text-neutral-300 leading-[1.65]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#800020] mt-2.5 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-7 border-t border-white/10">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
                <span className="text-[#800020] font-mono mr-2">03.</span>
                What I Learned
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-[1.75]">
                {project.learned}
              </p>
            </div>
          </div>
        </section>

        <footer className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <Link
            href={`/Projects/${prevProject.slug}`}
            className="inline-flex items-center gap-2.5 text-sm font-medium text-neutral-300 hover:text-white transition-colors"
          >
            <FaArrowLeft className="w-3.5 h-3.5" />
            <span>Previous: {prevProject.title}</span>
          </Link>

          <Link
            href={`/Projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#800020] hover:text-white transition-colors"
          >
            <span>Next: {nextProject.title}</span>
            <FaArrowRight className="w-3.5 h-3.5" />
          </Link>
        </footer>
      </div>
    </main>
  );
}
