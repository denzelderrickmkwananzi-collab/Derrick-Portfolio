export interface ProjectCaseStudy {
  slug: string;
  number: string;
  category: string;
  year: string;
  title: string;
  summary: string;
  liveUrl?: string;
  githubUrl: string;
  coverImage: string;
  role: string;
  techStack: string;
  timeline: string;
  keyFocus: string;
  problem: string;
  features: string[];
  learned: string;
}

export const projectsData: ProjectCaseStudy[] = [
  {
    slug: "nyamatusi",
    number: "01",
    category: "WEB PLATFORM",
    year: "2026",
    title: "Nyamatusi",
    summary:
      "A responsive web platform built and deployed to showcase safari experiences, structured navigation, and clean interactive layouts.",
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    coverImage: "https://ik.imagekit.io/84bzzsqpdl/ImageTest/nyamatus.jpeg",
    role: "Frontend Developer",
    techStack: "HTML, CSS, JavaScript",
    timeline: "2026",
    keyFocus: "Responsive Layout & Visual Storytelling",
    problem:
      "Hospitality and safari websites need clear visual hierarchy and effortless navigation so visitors can explore destinations and experiences without clutter across mobile and desktop devices.",
    features: [
      "Responsive multi-section layout built for desktop, tablet, and mobile viewports.",
      "Structured destination and experience sections with clear visual hierarchy.",
      "Interactive navigation and smooth user flow deployed live via GitHub Pages.",
    ],
    learned:
      "Strengthened my understanding of semantic HTML, responsive CSS grid systems, and deploying clean production-ready static web experiences.",
  },
  {
    slug: "jafuta-foundation",
    number: "02",
    category: "COMMUNITY WEB APP",
    year: "2026",
    title: "Jafuta Foundation",
    summary:
      "A community-focused web experience highlighting local innovation hub initiatives, regional programs, and accessible information architecture.",
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    coverImage: "https://ik.imagekit.io/84bzzsqpdl/ImageTest/jafuta.jpeg",
    role: "Frontend Developer & UI Builder",
    techStack: "React, Tailwind CSS",
    timeline: "2026",
    keyFocus: "Component Architecture & Accessibility",
    problem:
      "Community initiatives require an organized, approachable digital presence that communicates programs, impact areas, and ways to get involved clearly.",
    features: [
      "Modular React component structure for scalable program and story sections.",
      "Clean typography and accessible contrast tailored for everyday readability.",
      "Fast, mobile-friendly layout styled consistently with Tailwind CSS.",
    ],
    learned:
      "Learned how to break real-world organizational content into reusable React components while keeping layouts clean and easy to maintain.",
  },
  {
    slug: "my-taska-dashboard",
    number: "03",
    category: "FULL-STACK WEB APP",
    year: "2026",
    title: "My Taska Dashboard",
    summary:
      "An interactive task management dashboard built to organize daily priorities, filter workflows, and track progress.",
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    coverImage: "https://ik.imagekit.io/84bzzsqpdl/ImageTest/taska.jpeg?updatedAt=1796387552782",
    role: "Full-Stack Developer",
    techStack: "React, Next.js, Tailwind CSS",
    timeline: "2026",
    keyFocus: "State Management & Dashboard UI",
    problem:
      "Managing daily development and personal tasks across scattered notes makes it difficult to prioritize work and track steady progress.",
    features: [
      "Task creation, status updates, and priority categorization inside a structured board view.",
      "Dynamic filtering and search controls for quick task lookup.",
      "Responsive sidebar and widescreen workspace layout built with reusable components.",
    ],
    learned:
      "Deepened my practical skills in React state management, component composition, and structuring clean multi-column application interfaces.",
  },
  {
    slug: "agro-safe",
    number: "04",
    category: "FULL-STACK PLATFORM",
    year: "2026",
    title: "Agro-Safe",
    summary:
      "A digital livestock health and veterinary support platform designed to connect farmers with timely care resources and practical tracking tools.",
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    coverImage: "https://ik.imagekit.io/84bzzsqpdl/ImageTest/agrosafe.jpeg?updatedAt=1796387552349",
    role: "Full-Stack Developer",
    techStack: "Next.js, Tailwind CSS, APIs",
    timeline: "2026",
    keyFocus: "Data Handling & Practical UX",
    problem:
      "Farmers often lack a straightforward digital tool to log livestock health observations, access guidance, and connect with veterinary support quickly.",
    features: [
      "Structured health tracking and resource lookup tailored for clarity and ease of use.",
      "API-driven data handling connecting frontend forms with organized records.",
      "Responsive interface designed to work reliably across varying screen sizes.",
    ],
    learned:
      "Gained hands-on experience designing user-centered forms, handling structured data flows, and building purpose-driven applications.",
  },
    {
    slug: "python-projects",
    number: "05",
    category: "PYTHON & LOGIC",
    year: "2026",
    title: "Python Projects",
    summary:
      "A collection of practical Python scripts and command-line applications focused on programming fundamentals, problem-solving, and clean logic.",
    githubUrl: "https://github.com",
    coverImage:
      "https://ik.imagekit.io/84bzzsqpdl/ImageTest/Python%20Programming%20for%20Beginners%202026_%20Step-by-Step%20Guide%20to%20Confident%20Coding.jpg?updatedAt=1796387553378",
    role: "Python Developer",
    techStack: "Python, Data Structures, CLI",
    timeline: "2026",
    keyFocus: "Programming Logic & Problem Solving",
    problem:
      "Transitioning from syntax basics to real-world programming requires hands-on practice breaking down problems, handling user input, and structuring reusable logic.",
    features: [
      "Modular Python scripts built using functions, loops, conditionals, and data structures.",
      "Interactive command-line tools with clear input validation and error handling.",
      "Organized repository structure documented for readability and continuous iteration.",
    ],
    learned:
      "Strengthened my core algorithmic thinking, debugging habits, and ability to write clean, maintainable Python code before expanding into backend web development.",
  },

  {
    slug: "denzel-dev",
    number: "06",
    category: "PORTFOLIO & DESIGN SYSTEM",
    year: "2026",
    title: "denzel.dev",
    summary:
      "My personal developer portfolio crafted with modular Next.js components, dynamic routing, and structured editorial typography.",
    liveUrl: "https://github.com",
    githubUrl: "https://github.com",
    coverImage: "https://ik.imagekit.io/84bzzsqpdl/ImageTest/portfolio.jpeg",
    role: "Full-Stack Developer & Designer",
    techStack: "Next.js, TypeScript, Tailwind CSS",
    timeline: "2026",
    keyFocus: "Next.js App Router & Design Systems",
    problem:
      "Needed a dedicated home on the web to present my projects, development journey, and technical stack with clarity and honest positioning.",
    features: [
      "Dynamic Next.js App Router pages for individual project case studies and engagement models.",
      "Consistent design tokens, responsive grids, and clean TypeScript data structures.",
      "Modular architecture built for easy updates as new projects and skills are added.",
    ],
    learned:
      "Solidified my grasp of Next.js App Router, dynamic route generation, TypeScript interfaces, and maintaining visual consistency across a multi-page site.",
  },
];
