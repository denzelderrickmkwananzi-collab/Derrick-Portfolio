"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface ProjectItem {
  id: string;
  title: string;
  image: string;
  href: string;
  bgColor?: string;
}

const projects: ProjectItem[] = [
  {
    id: "project-1",
    title: "Nyamatusi Web Platform",
    image: "https://ik.imagekit.io/84bzzsqpdl/ImageTest/nyamatus.jpeg?updatedAt=1796387555050",
    href: "/Projects",
    bgColor: "bg-[#FBEFF2]",
  },
  {
    id: "project-2",
    title: "Jafuta Foundation Website",
    image: "https://ik.imagekit.io/84bzzsqpdl/ImageTest/jafuta.jpeg?updatedAt=1796387555019",
    href: "/Projects",
    bgColor: "bg-[#F1F8EC]",
  },
  {
    id: "project-3",
    title: "Agro-Safe Livestock Health Platform",
    image: "https://ik.imagekit.io/84bzzsqpdl/ImageTest/agrosafe.jpeg?updatedAt=1796387552349",
    href: "/Projects",
    bgColor: "bg-[#113019]",
  },
  {
    id: "project-4",
    title: "My Taska Dashboard",
    image: "https://ik.imagekit.io/84bzzsqpdl/ImageTest/taska.jpeg?updatedAt=1796387552782",
    href: "/Projects",
    bgColor: "bg-[#6D28D9]",
  },
  {
    id: "project-5",
    title: "Python Projects Collection",
    image: "https://ik.imagekit.io/84bzzsqpdl/ImageTest/Python%20Programming%20for%20Beginners%202026_%20Step-by-Step%20Guide%20to%20Confident%20Coding.jpg?updatedAt=1796387553378",
    href: "/Projects",
    bgColor: "bg-[#2563EB]",
  },
  {
    id: "project-6",
    title: "Denzel's Portfolio",
    image: "https://ik.imagekit.io/84bzzsqpdl/ImageTest/portfolio.jpeg?updatedAt=1796387553275",
    href: "/Projects",
    bgColor: "bg-[#5B21B6]",
  },
];


export default function Projects() {
 
  const trackItems = [...projects, ...projects];

  return (
    <section
      id="work"
      className="w-full bg-bg-primary text-text-primary font-sans py-20 overflow-hidden"
    >
      
      <div className="max-w-3xl mx-auto px-6 text-center mb-12">
        <h2 className="text-4xl sm:text-[42px] font-bold tracking-[-0.03em] text-text-primary mb-2.5">
          Recent Projects
        </h2>
        <p className="text-[14px] sm:text-[15px] text-text-secondary">
          A collection of ideas shaped into meaningful work.
        </p>
      </div>
      
      <div className="relative w-full overflow-hidden group">
        <div className="flex w-max gap-5 animate-marquee group-hover:[animation-play-state:paused] px-2">
          {trackItems.map((project, index) => (
            <Link
              key={`${project.id}-${index}`}
              href={project.href}
              target="_blank"
              className="group/card block w-[270px] sm:w-[310px] shrink-0"
            >
             
             <div
                className={`relative w-full aspect-[16/11] rounded-[20px] overflow-hidden border border-border-subtle shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-transform duration-300 group-hover/card:-translate-y-1 ${
                  project.bgColor || "bg-bg-surface"
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                />
              </div>

              <p className="mt-3 text-center text-[13.5px] font-semibold text-text-primary tracking-tight group-hover/card:text-text-secondary transition-colors">
                {project.title}
              </p>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center px-6">
        <Link
          href="https://github.com"
          target="_blank"
          className="inline-flex items-center justify-center bg-bg-surface hover:bg-accent hover:text-accent-foreground text-text-primary border border-border-subtle text-[13px] font-semibold px-6 py-3 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.02)] transition-colors"
        >
          View More on GitHub
        </Link>
      </div>

       <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 34s linear infinite;
        }
      `}</style>
    </section>
  );
}
