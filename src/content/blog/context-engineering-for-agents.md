---
title: 'Context engineering for agents'
description: 'What enters the window, when, and what gets dropped — the real agent bottleneck.'
pubDate: 2026-12-15
topic: agents
difficulty: deep
tags: ['context-engineering', 'prompts', 'agents', 'tools']
---

Agent quality often fails as **context quality**: too many tools, noisy logs, missing facts, stale memory.

## Levers

```mermaid
mindmap
  root((Context))
    System_and_skills
    Tool_schemas
    Retrieved_docs
    Scratch_and_history
    Observations
```

## How it works

Every turn you choose: which skill text, which tool schemas, which memories, which observations. Progressive disclosure ([MCP](/ainternals/blog/mcp-and-tool-servers/)) and summarization ([memory](/ainternals/blog/memory-for-agents/)) are techniques; the discipline is **budgeting** the window for the task.

Patterns that help: small default tool sets, retrieve-on-demand, strip huge tool outputs, pin critical instructions high, eval with real traces. Patterns that hurt: dumping entire MCP catalogs, unbounded stack traces, contradictory skills.

## Landmarks

| Piece | Where |
| --- | --- |
| Window cost | [Context windows](/ainternals/blog/context-windows-and-attention-cost/) |
| Tool discovery | MCP client best practices |
| Traces | [Evaluating agents](/ainternals/blog/evaluating-agents/) |

## Lab — Audit one failing trace

<div class="lab">

### Lab — Token autopsy

Take any long agent transcript. Roughly % of tokens in: instructions, tools, retrieval, observations. Circle the biggest bucket.

**Expect:** observations or tools often dominate. Cut there first.

</div>

## Keep reading

- [Agent skills and workflows](/ainternals/blog/agent-skills-and-workflows/)
- [Evaluating agents](/ainternals/blog/evaluating-agents/)
