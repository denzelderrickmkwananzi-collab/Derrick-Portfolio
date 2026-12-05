export type LearningStatus = "In Progress" | "Practicing" | "Next Up";

export interface LearningItem {
  id: string;
  topic: string;
  category: "Backend" | "Full-Stack" | "Architecture";
  status: LearningStatus;
  focusNote: string;
  updatedAt: string;
}

export const currentlyLearningList: LearningItem[] = [
  {
    id: "backend-dev",
    topic: "Backend Development",
    category: "Backend",
    status: "In Progress",
    focusNote:
      "Structuring server-side logic, routing, middleware, and authentication flows with Node.js.",
    updatedAt: "Dec 2026",
  },
  {
    id: "apis-data",
    topic: "APIs & Data Handling",
    category: "Backend",
    status: "In Progress",
    focusNote:
      "Designing RESTful endpoints, validating request payloads, and handling async data cleanly.",
    updatedAt: "Dec 2026",
  },
  {
    id: "database-fundamentals",
    topic: "Database Fundamentals",
    category: "Backend",
    status: "Practicing",
    focusNote:
      "Modeling schemas, writing CRUD queries, and connecting relational and document databases.",
    updatedAt: "Dec 2026",
  },
  {
    id: "nextjs-app-router",
    topic: "Next.js App Router",
    category: "Full-Stack",
    status: "Practicing",
    focusNote:
      "Organizing nested layouts, dynamic route segments, loading states, and server actions.",
    updatedAt: "Dec 2026",
  },
  {
    id: "server-client-components",
    topic: "Server & Client Components",
    category: "Architecture",
    status: "Practicing",
    focusNote:
      "Understanding rendering boundaries—keeping data fetching on the server and interactivity on the client.",
    updatedAt: "Dec 2026",
  },
  {
    id: "fullstack-apps",
    topic: "Building Full-Stack Applications",
    category: "Full-Stack",
    status: "In Progress",
    focusNote:
      "Connecting frontend interfaces, backend APIs, and persistent storage into complete, deployed products.",
    updatedAt: "Dec 2026",
  },
];
