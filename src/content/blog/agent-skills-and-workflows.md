---
title: 'Agent skills and workflows'
description: 'Portable instruction packs — expertise layered on top of raw tool access.'
pubDate: 2026-12-15
topic: agents
difficulty: intermediate
tags: ['skills', 'SKILL.md', 'workflows', 'agents']
---

Tools give capability. **Skills** give procedure: when to call which tool, how to format results, what to do on failure.

## Split

```mermaid
flowchart TB
  Skill[Skill / workflow MD] --> Host
  MCP[MCP tool servers] --> Host
  Host --> Model
```

## How it works

A skill is usually a markdown (or package) the host loads **just-in-time**: domain rules, checklists, links to deeper refs. Progressive disclosure keeps the base prompt small. Good skills declare which MCP servers they need and avoid fighting server-level hints (JSON vs markdown wars).

Cursor-style `SKILL.md` files are one instance of this pattern; MCP “prompts” are another entry point for bundled instructions + resources. Interview angle: skills are software — version them, test them, don’t paste a novel into every request.

## Landmarks

| Piece | Where |
| --- | --- |
| MCP skills docs | modelcontextprotocol.io — build with agent skills |
| Skills vs MCP | Anthropic / MCP articles on separation of concerns |
| This repo | `prompts/WRITE-NOTE.md`, `REFRESH.md` as mini-skills |

## Lab — Write a tiny skill

<div class="lab">

### Lab — “PR summary” skill outline

In 8 lines: when to trigger, which tools (diff, issues), output format, one failure case. No fluff.

**Expect:** a procedure, not a tool list. That distinction is the point.

</div>

## Keep reading

- [MCP and tool servers](/ainternals/blog/mcp-and-tool-servers/)
- [Context engineering for agents](/ainternals/blog/context-engineering-for-agents/)
