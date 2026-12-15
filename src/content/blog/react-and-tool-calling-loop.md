---
title: 'ReAct and the tool-calling loop'
description: 'Thought, action, observation — the basic agent loop behind most tool-using demos.'
pubDate: 2026-12-15
topic: agents
difficulty: intro
tags: ['ReAct', 'tools', 'agents', 'loop']
---

Most “agents” at work are a **loop**: model proposes an action, runtime runs a tool, observation returns, repeat until a final answer.

## Loop

```mermaid
sequenceDiagram
  participant M as Model
  participant R as Runtime
  participant T as Tool
  M->>M: reason
  M->>R: tool call
  R->>T: execute
  T-->>R: result
  R->>M: observation
  M->>M: next step or final answer
```

## How it works

**ReAct** (Yao et al.) interleaves free-text reasoning with actions. Modern APIs often replace free-text actions with **structured tool calls** (JSON name + arguments) validated against schemas ([structured outputs](/ainternals/blog/structured-outputs-and-function-schemas/)).

The runtime must: expose tool definitions, parse calls, enforce permissions, inject observations into the next messages, and stop on limits. Multi-step failure modes: infinite loops, hallucinated tools, huge observations blowing context.

Surveys (e.g. arXiv:2404.11584, 2406.05804) place ReAct as the default single-agent pattern; reflection / multi-agent appear when one loop is not enough.

## Landmarks

| Piece | Where |
| --- | --- |
| ReAct | arXiv:2210.03629 |
| Agent surveys | arXiv:2404.11584, 2406.05804 |
| API tool calls | OpenAI / Anthropic tool-use docs |

## Lab — One-tool agent on paper

<div class="lab">

### Lab — Trace three turns

Task: “What’s the weather in Austin and should I bring an umbrella?” Tools: `get_weather(city)`. Write the tool call, a fake observation, and the final answer messages.

**Expect:** at least one tool round-trip before the final natural-language answer. That transcript *is* the agent.

</div>

## Keep reading

- [Structured outputs and function schemas](/ainternals/blog/structured-outputs-and-function-schemas/)
- [MCP and tool servers](/ainternals/blog/mcp-and-tool-servers/)
