export interface EngagementTier {
  slug: "audit" | "custom-build" | "retainer";
  number: string;
  tabLabel: string;
  fileName: string;
  title: string;
  audience: string;
  description: string;
  ctaLabel: string;
  deliverables: string[];
  timeline: string;
  idealFor: string;
}

export const engagementTiers: EngagementTier[] = [
  {
    slug: "audit",
    number: "01",
    tabLabel: "Audit",
    fileName: "01-strategy-audit.ts",
    title: "Strategy & Technical Audit",
    audience: "For founders who need clarity before writing code.",
    description:
      "Get a 60-minute deep dive into your idea, codebase, or bottlenecks—and walk away with a clear, prioritized roadmap to launch.",
    ctaLabel: "Book a Strategy Call",
    deliverables: [
      "60-minute live architecture & UX walkthrough",
      "Tech stack & performance bottleneck review",
      "Written step-by-step execution roadmap",
    ],
    timeline: "48-hour turnaround",
    idealFor: "Early-stage founders & existing MVPs needing direction",
  },
  {
    slug: "custom-build",
    number: "02",
    tabLabel: "Custom Build",
    fileName: "02-custom-mvp-build.tsx",
    title: "Custom Web & MVP Builds",
    audience: "For teams ready to turn designs into a live product.",
    description:
      "End-to-end full-stack development—from Figma prototypes to a fast, responsive, and deployed web application built to scale.",
    ctaLabel: "Start a Project",
    deliverables: [
      "Responsive Next.js & Tailwind CSS frontend",
      "Scalable backend APIs & database setup",
      "Production deployment & handoff documentation",
    ],
    timeline: "2 – 6 weeks",
    idealFor: "Startups & businesses launching a new web product",
  },
  {
    slug: "retainer",
    number: "03",
    tabLabel: "Retainer",
    fileName: "03-ongoing-partner.config.ts",
    title: "Ongoing Dev Partner",
    audience: "For growing brands that need continuous engineering.",
    description:
      "Skip the hiring overhead. Get dedicated weekly sprints, new features, and ongoing maintenance on a flexible monthly retainer.",
    ctaLabel: "Check Availability",
    deliverables: [
      "Weekly feature shipping & UI refinements",
      "Continuous performance, SEO & bug monitoring",
      "Direct async communication & priority support",
    ],
    timeline: "Monthly flexible sprints",
    idealFor: "Growing teams scaling active web platforms",
  },
];
