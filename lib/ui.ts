import type { Difficulty, Verdict } from "@/lib/types";

/** Tailwind classes for a difficulty badge. Pure — safe in client components. */
export function difficultyTone(d: Difficulty): string {
  switch (d) {
    case "Easy":
      return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
    case "Medium":
      return "border-amber-500/30 bg-amber-500/10 text-amber-400";
    case "Hard":
      return "border-rose-500/30 bg-rose-500/10 text-rose-400";
  }
}

/** Tailwind classes for a verdict badge. */
export function verdictTone(v: Verdict): string {
  switch (v) {
    case "Offer":
      return "border-sky-500/30 bg-sky-500/10 text-sky-400";
    case "Rejected":
      return "border-rose-500/30 bg-rose-500/10 text-rose-400";
    case "No response":
      return "border-neutral-700 bg-neutral-800/60 text-neutral-400";
  }
}
