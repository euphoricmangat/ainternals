---
title: 'Evaluating agents'
description: 'Task success, tool correctness, cost, and latency — measure the loop, not the vibe.'
pubDate: 2026-12-15
topic: evaluation
difficulty: intermediate
tags: ['eval', 'agents', 'metrics', 'traces']
---

Shipping agents without eval is guessing. Hiring managers ask how you know it works.

## Dimensions

```mermaid
flowchart TB
  Success[Task success] --> Trace[Trace review]
  Tools[Tool correctness] --> Trace
  Cost[Tokens / money] --> Trace
  Latency[Latency] --> Trace
```

## How it works

Offline: golden tasks with expected tools/answers; grade exact match, rubric LLM-as-judge, or human review. Online: sample production traces, track success proxies, cost per task, p95 latency. Split **retrieval** vs **generation** vs **tool choice** errors.

Automate regression suites for prompts/skills like code tests ([eval harnesses](/ainternals/blog/eval-harnesses-for-llm-apps/)). Log tool names, args, and observations — you cannot debug what you did not record.

## Landmarks

| Piece | Where |
| --- | --- |
| Trace logging | OpenTelemetry-style spans / provider trace UIs |
| Harness note | [Eval harnesses for LLM apps](/ainternals/blog/eval-harnesses-for-llm-apps/) |
| Agent quality | Tool success rate, loops-to-done, human handoff rate |

## Lab — Three metrics

<div class="lab">

### Lab — Scorecard

For a support bot with a `refund` tool, define success, one safety metric, and one cost metric.

**Expect:** e.g. correct resolution rate, unauthorized refund rate, median tokens/session. Concrete > “feels better.”

</div>

## Keep reading

- [Eval harnesses for LLM apps](/ainternals/blog/eval-harnesses-for-llm-apps/)
- [Context engineering for agents](/ainternals/blog/context-engineering-for-agents/)
