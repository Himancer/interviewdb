"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Building2, Layers, CalendarDays, SearchX } from "lucide-react";
import type { Difficulty, ExperienceMeta, Verdict } from "@/lib/types";
import { DIFFICULTIES, VERDICTS } from "@/lib/types";
import { difficultyTone, verdictTone } from "@/lib/ui";

type DifficultyFilter = Difficulty | "All";
type VerdictFilter = Verdict | "All";

function FilterButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
        active
          ? "border-sky-500/50 bg-sky-500/10 text-sky-300"
          : "border-neutral-800 bg-neutral-900/40 text-neutral-500 hover:border-neutral-700 hover:text-neutral-300"
      }`}
    >
      {label}
    </button>
  );
}

export default function ExperienceExplorer({
  experiences,
}: {
  experiences: ExperienceMeta[];
}) {
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("All");
  const [verdict, setVerdict] = useState<VerdictFilter>("All");

  const filtered = useMemo(
    () =>
      experiences.filter(
        (e) =>
          (difficulty === "All" || e.difficulty === difficulty) &&
          (verdict === "All" || e.verdict === verdict)
      ),
    [experiences, difficulty, verdict]
  );

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-600">
            Difficulty
          </span>
          {(["All", ...DIFFICULTIES] as DifficultyFilter[]).map((d) => (
            <FilterButton
              key={d}
              label={d}
              active={difficulty === d}
              onClick={() => setDifficulty(d)}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-600">
            Verdict
          </span>
          {(["All", ...VERDICTS] as VerdictFilter[]).map((v) => (
            <FilterButton
              key={v}
              label={v}
              active={verdict === v}
              onClick={() => setVerdict(v)}
            />
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 flex flex-col items-center gap-3 rounded-xl border border-dashed border-neutral-800 py-16 text-center">
          <SearchX className="h-6 w-6 text-neutral-600" strokeWidth={1.5} />
          <p className="text-sm text-neutral-500">
            No experiences match those filters yet.
          </p>
          <a
            href="#share"
            className="font-mono text-xs text-sky-400 hover:underline"
          >
            Be the first to share one →
          </a>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {filtered.map((e) => (
            <Link
              key={e.slug}
              href={`/experience/${e.slug}`}
              className="group idb-fade rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-5 transition-all hover:-translate-y-0.5 hover:border-sky-500/40 hover:bg-neutral-900"
            >
              {e.sample && (
                <p className="mb-3 inline-flex rounded-full border border-sky-500/20 bg-sky-500/5 px-2.5 py-0.5 font-mono text-[10px] text-sky-400/80">
                  📋 Template entry
                </p>
              )}
              <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-neutral-100 transition-colors group-hover:text-sky-300">
                <Building2
                  className="h-4 w-4 shrink-0 text-neutral-600"
                  strokeWidth={1.5}
                />
                {e.company}
              </h3>
              <p className="mt-1 text-sm text-neutral-400">
                {e.role} · {e.level}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${difficultyTone(e.difficulty)}`}
                >
                  {e.difficulty}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${verdictTone(e.verdict)}`}
                >
                  {e.verdict}
                </span>
              </div>
              <div className="mt-4 flex items-center gap-4 font-mono text-[11px] text-neutral-600">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" strokeWidth={1.5} />
                  {e.rounds} rounds
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.5} />
                  {e.year}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
