// Shared types + constants, safe to import from client components
// (no node:fs — the filesystem loader lives in lib/experiences.ts).

export const DIFFICULTIES = ["Easy", "Medium", "Hard"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

export const VERDICTS = ["Offer", "Rejected", "No response"] as const;
export type Verdict = (typeof VERDICTS)[number];

export interface ExperienceMeta {
  slug: string;
  company: string;
  role: string;
  level: string;
  year: number;
  rounds: number;
  difficulty: Difficulty;
  verdict: Verdict;
  tags: string[];
  sample: boolean;
}

export interface Experience extends ExperienceMeta {
  content: string;
}
