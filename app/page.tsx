import { ArrowDown, GitPullRequest, Mic } from "lucide-react";
import { getAllExperiences } from "@/lib/experiences";
import ExperienceExplorer from "@/components/ExperienceExplorer";

const TEMPLATE = `---
company: "Company Name (or 'Large FinTech GCC' if anonymous)"
role: "SDE-2"
level: "Mid (3-5 YOE)"
year: 2026
rounds: 4
difficulty: "Medium"          # Easy | Medium | Hard
verdict: "Offer"              # Offer | Rejected | No response
tags: ["dsa", "system-design"]
---

## The Process

1. **Online Assessment (90 min)** — what it covered, platform, cutoff.
2. **DSA Round (60 min)** — topics, interviewer expectations.
3. **Hiring Manager Round (45 min)** — what they dug into.
4. **HR Round (30 min)** — comp, notice period, logistics.

## Questions Asked

- Actual questions, as close to verbatim as you remember.
- Follow-ups count too.

## Advice

- What you would tell a friend interviewing there next week.`;

export default function Home() {
  const experiences = getAllExperiences();
  const companies = new Set(experiences.map((e) => e.company)).size;

  return (
    <div className="idb-fade">
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-5 pb-16 pt-20 sm:pt-28">
        <p className="inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-sky-500/5 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-sky-400">
          <Mic className="h-3 w-3" strokeWidth={1.5} />
          open-source · community-sourced
        </p>
        <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-neutral-50 sm:text-6xl">
          Real interview processes,{" "}
          <span className="text-sky-400">mapped by candidates.</span>
        </h1>
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-neutral-400">
          Round-by-round breakdowns, the questions actually asked, and honest
          advice — written by people who sat the interview. No login, no
          paywall. Contributed in Markdown via pull requests.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#browse"
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-medium text-neutral-950 transition-colors hover:bg-sky-400"
          >
            Browse experiences
            <ArrowDown className="h-4 w-4" strokeWidth={2} />
          </a>
          <a
            href="#share"
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-800 px-5 py-2.5 text-sm text-neutral-300 transition-colors hover:border-sky-500/40 hover:text-sky-300"
          >
            <GitPullRequest className="h-4 w-4" strokeWidth={1.5} />
            Share yours
          </a>
        </div>
        <p className="mt-8 font-mono text-xs text-neutral-600">
          {experiences.length} experiences · {companies} companies · 100%
          markdown
        </p>
      </section>

      {/* Explorer */}
      <section id="browse" className="mx-auto max-w-5xl scroll-mt-8 px-5 pb-20">
        <h2 className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
          The database
        </h2>
        <ExperienceExplorer experiences={experiences} />
      </section>

      {/* Share yours */}
      <section
        id="share"
        className="mx-auto max-w-5xl scroll-mt-8 border-t border-neutral-900 px-5 py-20"
      >
        <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
          Share yours
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-neutral-400">
          Sat an interview recently? Add it as a Markdown file — anonymous
          company names are welcome. Every entry helps the next candidate walk
          in prepared.
        </p>
        <ol className="mt-6 max-w-xl list-decimal space-y-2 pl-5 text-sm leading-relaxed text-neutral-300">
          <li>Fork the repository and create a branch.</li>
          <li>
            Copy the template below into{" "}
            <code className="rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-[13px] text-sky-300">
              content/experiences/your-company-role.md
            </code>
            .
          </li>
          <li>Fill in the frontmatter and the three sections.</li>
          <li>Open a pull request — it goes live on the next deploy.</li>
        </ol>
        <pre className="mt-8 overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-900/60 p-5 font-mono text-[12.5px] leading-relaxed text-neutral-300">
          <code>{TEMPLATE}</code>
        </pre>
      </section>
    </div>
  );
}
