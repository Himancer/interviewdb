import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  DIFFICULTIES,
  VERDICTS,
  type Difficulty,
  type Experience,
  type ExperienceMeta,
  type Verdict,
} from "@/lib/types";

const DIR = path.join(process.cwd(), "content", "experiences");

export function getAllSlugs(): string[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

/**
 * Validate untrusted frontmatter (entries arrive via GitHub PRs). Throws a
 * descriptive error at build time so a malformed contribution fails the
 * build loudly instead of silently shipping a broken page.
 */
function validateFrontmatter(
  slug: string,
  data: Record<string, unknown>
): Omit<ExperienceMeta, "slug"> {
  const str = (key: string): string => {
    const v = data[key];
    if (typeof v !== "string" || v.trim() === "") {
      throw new Error(
        `content/experiences/${slug}.md: frontmatter "${key}" must be a non-empty string`
      );
    }
    return v;
  };

  const num = (key: string): number => {
    const v = data[key];
    if (typeof v !== "number" || !Number.isFinite(v)) {
      throw new Error(
        `content/experiences/${slug}.md: frontmatter "${key}" must be a number`
      );
    }
    return v;
  };

  const difficulty = str("difficulty");
  if (!DIFFICULTIES.includes(difficulty as Difficulty)) {
    throw new Error(
      `content/experiences/${slug}.md: "difficulty" must be one of ${DIFFICULTIES.join(", ")} (got "${difficulty}")`
    );
  }

  const verdict = str("verdict");
  if (!VERDICTS.includes(verdict as Verdict)) {
    throw new Error(
      `content/experiences/${slug}.md: "verdict" must be one of ${VERDICTS.join(", ")} (got "${verdict}")`
    );
  }

  const tags = data.tags;
  if (!Array.isArray(tags) || !tags.every((t) => typeof t === "string")) {
    throw new Error(
      `content/experiences/${slug}.md: "tags" must be an array of strings`
    );
  }

  return {
    company: str("company"),
    role: str("role"),
    level: str("level"),
    year: num("year"),
    rounds: num("rounds"),
    difficulty: difficulty as Difficulty,
    verdict: verdict as Verdict,
    tags: tags as string[],
    sample: data.sample === true,
  };
}

export function getExperience(slug: string): Experience {
  // Guard against path traversal via a crafted slug (e.g. "../secret").
  if (!/^[a-z0-9-]+$/.test(slug)) {
    throw new Error(`Invalid experience slug: "${slug}"`);
  }
  const file = fs.readFileSync(path.join(DIR, `${slug}.md`), "utf8");
  const { data, content } = matter(file);
  const meta = validateFrontmatter(slug, data as Record<string, unknown>);
  return { slug, content, ...meta };
}

export function getAllExperiences(): ExperienceMeta[] {
  return getAllSlugs()
    .map((s) => {
      const { content, ...meta } = getExperience(s);
      return meta;
    })
    .sort((a, b) => b.year - a.year || a.company.localeCompare(b.company));
}
