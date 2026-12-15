# Ainternals — agent instructions

This repo is a **personal job-ready AI learning wiki** (Astro → GitHub Pages at `/ainternals/`).

## Mission

1. Help the owner catch up on practical AI and stay interview / on-the-job ready.
2. Prefer mechanisms + labs over theory dumps.
3. Keep a spine (foundations → inference → agents) and a **Radar** track for misc / new / hiring-signal topics.
4. Refresh about every two weeks; never silently drop an important discovery.

## When you discover something new

Follow [prompts/DISCOVER.md](prompts/DISCOVER.md). Classify as: update note | new spine note | Radar note | curriculum reshape. Log it; ship within budget or leave on What's new.

## When the user asks for a refresh

Follow [REFRESH.md](REFRESH.md). Default budget: **3–5** shippable updates, with **Radar bandwidth** (~20–40%) unless the spine is still empty.

## Writing notes

Follow [prompts/WRITE-NOTE.md](prompts/WRITE-NOTE.md). Cite primary sources (arXiv, specs, maintainer blogs). Do not paste long papers. Quote Mermaid labels that look like paths.

## Stack reminders

- Content: `src/content/blog/*.md`
- Order: `src/utils/curriculum.ts`
- Paths / What's new: `src/pages/paths.astro`, `src/pages/whats-new.astro`
- Base path: `/ainternals/`
- Dev: `npx astro dev --host 127.0.0.1 --port 4321` → http://127.0.0.1:4321/ainternals/

## Out of scope unless asked

Deep quantum curricula, full AI-security tracks, unattended cron paper bots, training-from-scratch math courses.
