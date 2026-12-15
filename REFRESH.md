# Ainternals refresh playbook (~2 weeks)

User prompt example: **Ainternals refresh — last 2 weeks**

## Steps

1. **Scope** — Default: foundations, inference, agents/tools, Radar. Add quantum/security only if the user names them.
2. **Scan** — arXiv (cs.AI / cs.CL / cs.LG), MCP / OpenAI / Anthropic docs, vLLM and major serving blogs, hiring-signal posts if relevant.
3. **Brief** — Write `research/YYYY-MM-DD/brief.md` (local OK): 5–12 bullets with links and “why it matters for jobs / practice.”
4. **Propose** — Up to **3–5** actions:
   - Update an existing note (`updatedDate`)
   - New Path A/B/C note
   - New **Radar** note (reserve ~20–40% of the budget)
   - What's new only
   - Curriculum reshape if research shows a better cut
5. **Ship** — Implement the set (or the user’s picks), update [src/pages/whats-new.astro](src/pages/whats-new.astro), `npm run build`, commit, push `main` if asked.
6. **Do not** boil the ocean or rewrite the whole spine every refresh.

## Quality bar

Every new/updated note needs: job why → diagram → How it works → landmarks → lab → keep-reading. See [prompts/WRITE-NOTE.md](prompts/WRITE-NOTE.md).
