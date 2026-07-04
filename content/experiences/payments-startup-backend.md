---
company: "Payments Startup (Series B)"
role: "Backend Engineer"
level: "Mid (2-4 YOE)"
year: 2025
rounds: 4
difficulty: "Medium"
verdict: "Rejected"
tags: ["nodejs", "apis", "take-home", "system-design"]
sample: true
---

## The Process

1. **Recruiter Screen (20 min)** — Quick call about current role, notice period, and expected CTC. Moved fast; take-home link arrived the same evening.
2. **Take-home Assignment (4-6 hrs, 3-day window)** — Build a small REST API for wallet transfers with idempotency keys, tests, and a README. Reviewed asynchronously; feedback shared in the next round.
3. **Code Review + Pairing Round (60 min)** — Walked through my take-home, defended design choices, then live-extended it: add a daily transfer limit per user. They watched how I navigated my own code.
4. **System Design Round (60 min)** — Design a payment-status webhook delivery system: retries, ordering, dead-letter handling, idempotent consumers. This is where I struggled with the retry/ordering trade-offs, and the process ended here.

## Questions Asked

- How do idempotency keys actually work end-to-end? Where do you store them and for how long?
- What happens if two concurrent requests hit the transfer endpoint with the same key?
- Extend your take-home: enforce a rolling 24-hour transfer limit without a cron job.
- Design webhook delivery with at-least-once semantics — how do consumers avoid double-processing?
- Why did you pick Postgres row locks over Redis locks in your assignment?

## Advice

- Startups here weight the take-home heavily — a clean README and tests mattered more than extra features.
- Know your own submitted code cold; the pairing round is entirely built on it.
- For payments companies, prepare idempotency, retries, and exactly-once vs at-least-once semantics specifically. Generic system-design prep wasn't enough for me.
- Rejection came with actual feedback within 2 days, which was refreshing.
