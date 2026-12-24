---
name: portfolio-upgrade
description: End-to-end portfolio audit, redesign, and upgrade workflow using the specialized subagent team (team-leader, auditor, ui-ux-designer, copy-strategist, seo-discoverability, portfolio-benchmarker, frontend-engineer). Use when auditing, redesigning, optimizing, or adding new projects to the portfolio.
argument-hint: "[focus-area, e.g. full-audit, hero, performance, projects]"
---

# Portfolio Upgrade Workflow

Run this 5-step workflow whenever upgrading `https://kurt-encarnacion.pages.dev/`. Focus area (if provided): `$ARGUMENTS`.

## Step 1: Discover (Read-Only)
Inspect the repository root, `package.json`, framework config, routing, styling setup, and Cloudflare Pages config so all agents share accurate context.

## Step 2: Parallel Audit
Spawn these five subagents **in parallel** against the codebase (scoped to `$ARGUMENTS` if specified, otherwise full site):
1. `auditor` – code quality, build/lint/typecheck, Core Web Vitals, accessibility, Cloudflare Pages config.
2. `ui-ux-designer` – visual hierarchy, typography, spacing, responsiveness, micro-interactions.
3. `copy-strategist` – hero clarity, bio, project case studies, CTAs.
4. `seo-discoverability` – meta tags, Open Graph/Twitter cards, JSON-LD schema, sitemap/robots.
5. `portfolio-benchmarker` – top-1% industry benchmark, room for improvement, signature upgrade ideas, and clutter to cut.

## Step 3: Synthesize Plan (Pause for Approval)
Pass all five reports to `team-leader` to merge, deduplicate, resolve trade-offs, and produce a concise prioritized roadmap (**Quick Wins**, **High-Impact Upgrades**, **Polish**).

**STOP HERE.** Present the roadmap (plus any `copy-strategist` questions for Kurt) and wait for explicit approval on which items to implement before editing any site source files.

## Step 4: Implement
Delegate approved items to `frontend-engineer` in small, logical batches. Require a passing local build, lint, and typecheck after each batch.

## Step 5: Verify
Run `auditor` on the modified files and final build output to confirm zero regressions. If `auditor` flags Critical or High issues, route them back to `frontend-engineer` until clean, then present the final summary.
