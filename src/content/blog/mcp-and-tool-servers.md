---
title: 'MCP and tool servers'
description: 'Model Context Protocol — standard tools, resources, and prompts hosts can plug in.'
pubDate: 2026-12-15
topic: tools
difficulty: intermediate
tags: ['MCP', 'tools', 'protocol', 'servers']
---

**MCP** (Model Context Protocol) standardizes how hosts talk to **tool servers**: list tools, call them, read resources, fetch prompts.

## Shape

```mermaid
flowchart LR
  Host[MCP host / client] --> Server1[Server filesystem]
  Host --> Server2[Server GitHub]
  Host --> Server3[Server DB]
```

## How it works

A server exposes `tools/list` and `tools/call` (plus resources/prompts). The host decides what to put in the model context. Naive hosts dump **every** tool schema into the prompt — that burns the window. **Progressive tool discovery** keeps a search/meta-tool and loads full schemas on demand (MCP client best practices).

Skills vs MCP: MCP is connectivity; skills/workflows encode *how* to use tools for a process ([agent skills](/ainternals/blog/agent-skills-and-workflows/)). Keep server hints generic; put sequencing in skills.

## Landmarks

| Piece | Where |
| --- | --- |
| Spec / docs | https://modelcontextprotocol.io/ |
| Progressive discovery | MCP client best practices |
| Transports | stdio / HTTP streaming per deployment |

## Lab — List before call

<div class="lab">

### Lab — Mental progressive discovery

You have 80 tools across 10 servers. Do you inject all schemas every turn? Sketch the meta-tool approach in three bullets.

**Expect:** catalog/search → load schema → call. That is the scalable host pattern.

</div>

## Keep reading

- [Agent skills and workflows](/ainternals/blog/agent-skills-and-workflows/)
- [Structured outputs and function schemas](/ainternals/blog/structured-outputs-and-function-schemas/)
