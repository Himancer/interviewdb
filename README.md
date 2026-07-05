# InterviewDB 🎤

**Real interview processes, mapped by candidates.**

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38BDF8?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-sky)

**🔗 Live demo: [interviewdb-two.vercel.app](https://interviewdb-two.vercel.app/)**

Round-by-round interview breakdowns, the questions actually asked, and honest advice — written by the people who sat the interview. No login, no paywall. Every entry is a Markdown file contributed via pull request.

> 📋 **The current entries are template entries** — clearly badged as such on the site. They show realistic round structures (OA → DSA rounds → Hiring Manager → HR) without inventing named-company specifics. Replace them with real experiences via PR.

## ✅ What works today

- **Browse & filter** — filter experiences by difficulty (Easy/Medium/Hard) and verdict (Offer/Rejected/No response), instantly, client-side.
- **Detail pages** — each experience gets a statically generated page rendering its Markdown: The Process, Questions Asked, Advice.
- **Markdown-as-database** — entries live in `content/experiences/*.md` with typed frontmatter, validated at build time. A malformed contribution fails the build loudly instead of shipping a broken page.
- **Contribute flow** — the site itself documents the entry template and PR steps.
- **Fully static (SSG)** — every page pre-rendered at build time; CSP and security headers configured.

## 🧱 Stack

- [Next.js 16](https://nextjs.org/) (App Router, static generation via `generateStaticParams`)
- TypeScript · Tailwind CSS 4 · lucide-react
- gray-matter + react-markdown + remark-gfm for the content pipeline

## 🚀 Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static production build
```

## ✍️ Add your experience

1. Fork the repo and create a branch.
2. Copy the template below into `content/experiences/your-company-role.md`.
3. Fill in the frontmatter and the three sections. Anonymous company names ("Large FinTech GCC") are welcome.
4. Open a pull request — it goes live on the next deploy.

```markdown
---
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

## Questions Asked

- Actual questions, as close to verbatim as you remember.

## Advice

- What you would tell a friend interviewing there next week.
```

## 🗺️ Roadmap (v0 → v1)

Not built yet — honest list:

- [ ] Real (non-template) experiences — the whole point; needs community PRs
- [ ] Company pages aggregating multiple experiences
- [ ] Search across questions asked
- [ ] Sort by year / rounds / difficulty
- [ ] Tag-based browsing
- [ ] RSS feed of new entries
- [ ] GitHub Action to lint frontmatter on PRs

## 👤 Author

**Himanshu Pandey**

- GitHub: [@Himancer](https://github.com/Himancer)
- LinkedIn: [linkedin.com/in/himanshu-pandey-ai](https://linkedin.com/in/himanshu-pandey-ai)
- Portfolio: [himanshu-portfolio-website-sr22.vercel.app](https://himanshu-portfolio-website-sr22.vercel.app)
