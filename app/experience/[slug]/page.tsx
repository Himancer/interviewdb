import type { Metadata } from "next";
import Link from "next/link";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ArrowLeft,
  Building2,
  CalendarDays,
  Layers,
  Tag,
} from "lucide-react";
import { getAllSlugs, getExperience } from "@/lib/experiences";
import { difficultyTone, verdictTone } from "@/lib/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const e = getExperience(slug);
  return {
    title: `${e.company} · ${e.role} — InterviewDB`,
    description: `Round-by-round interview breakdown: ${e.company}, ${e.role} (${e.level}), ${e.year}. Verdict: ${e.verdict}.`,
  };
}

export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const e = getExperience(slug);

  return (
    <article className="idb-fade mx-auto max-w-3xl px-5 pb-24 pt-12">
      <Link
        href="/#browse"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500 transition-colors hover:text-sky-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
        all experiences
      </Link>

      {e.sample && (
        <p className="mt-8 inline-flex rounded-full border border-sky-500/20 bg-sky-500/5 px-3 py-1 font-mono text-[11px] text-sky-400/80">
          📋 Template entry — replace with a real experience via PR
        </p>
      )}

      <h1 className="mt-4 flex items-start gap-3 text-3xl font-semibold tracking-tight text-neutral-50 sm:text-4xl">
        <Building2
          className="mt-1.5 h-6 w-6 shrink-0 text-neutral-600"
          strokeWidth={1.5}
        />
        {e.company}
      </h1>
      <p className="mt-2 text-lg text-neutral-400">
        {e.role} · {e.level}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-2">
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
        <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-800 px-2.5 py-0.5 font-mono text-[11px] text-neutral-500">
          <Layers className="h-3 w-3" strokeWidth={1.5} />
          {e.rounds} rounds
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-800 px-2.5 py-0.5 font-mono text-[11px] text-neutral-500">
          <CalendarDays className="h-3 w-3" strokeWidth={1.5} />
          {e.year}
        </span>
      </div>

      {e.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[11px] text-neutral-600">
          <Tag className="h-3 w-3" strokeWidth={1.5} />
          {e.tags.map((t) => (
            <span key={t}>#{t}</span>
          ))}
        </div>
      )}

      <div className="mt-10 border-t border-neutral-900 pt-10">
        <Markdown
          remarkPlugins={[remarkGfm]}
          components={{
            h2: (props) => (
              <h2
                className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-sky-400 first:mt-0"
                {...props}
              />
            ),
            h3: (props) => (
              <h3
                className="mt-6 text-base font-semibold text-neutral-100"
                {...props}
              />
            ),
            p: (props) => (
              <p
                className="mt-4 text-[15px] leading-relaxed text-neutral-300"
                {...props}
              />
            ),
            ol: (props) => (
              <ol
                className="mt-4 list-decimal space-y-3 pl-5 text-[15px] leading-relaxed text-neutral-300 marker:font-mono marker:text-xs marker:text-sky-500"
                {...props}
              />
            ),
            ul: (props) => (
              <ul
                className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-neutral-300 marker:text-sky-500"
                {...props}
              />
            ),
            li: (props) => <li className="pl-1" {...props} />,
            strong: (props) => (
              <strong className="font-semibold text-neutral-100" {...props} />
            ),
            code: (props) => (
              <code
                className="rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-[13px] text-sky-300"
                {...props}
              />
            ),
            blockquote: (props) => (
              <blockquote
                className="mt-4 border-l-2 border-sky-500/40 pl-4 text-neutral-400"
                {...props}
              />
            ),
          }}
        >
          {e.content}
        </Markdown>
      </div>

      <div className="mt-16 rounded-xl border border-neutral-800 bg-neutral-900/40 p-6">
        <p className="text-sm leading-relaxed text-neutral-400">
          Interviewed here too? Corrections and fresh experiences keep this
          page honest.
        </p>
        <a
          href="/#share"
          className="mt-3 inline-block font-mono text-xs text-sky-400 hover:underline"
        >
          Share yours →
        </a>
      </div>
    </article>
  );
}
