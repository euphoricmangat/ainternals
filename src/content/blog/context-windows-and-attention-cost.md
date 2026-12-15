---
title: 'Context windows and attention cost'
description: 'Why long prompts get expensive and slow — attention scales with sequence length.'
pubDate: 2026-12-15
topic: foundations
difficulty: intermediate
tags: ['context', 'attention', 'cost', 'latency']
---

“Just paste the whole repo” hits a wall: **context windows** are finite, and attention cost grows with how much you stuff in.

## Intuition

```mermaid
flowchart TB
  Short[Short prompt] --> Cheap[Cheaper prefill]
  Long[Long prompt] --> Heavy[Heavier prefill + bigger KV]
  Heavy --> Latency[Higher TTFT]
  Heavy --> Bill[Higher input cost]
```

## How it works

In standard attention, each new token can attend to prior tokens. Prefill over a long prompt does a large parallel chunk of that work; afterward the **KV cache** stores keys/values so decode does not recompute the whole prompt every step (see [KV cache](/ainternals/blog/kv-cache-and-pagedattention/)).

Practical consequences:

- Input tokens dominate cost on long RAG / agent traces.
- Time-to-first-token rises with prompt length.
- Stuffing irrelevant tools or docs crowds out useful signal (**context engineering**).

Long-context models raise the ceiling; they do not make attention free. Caching and prompt design still matter.

## Landmarks

| Idea | Where |
| --- | --- |
| Context limit | Model / API docs — max input (+ output) tokens |
| Prefill cost | [Prefill vs decode](/ainternals/blog/prefill-vs-decode/) |
| Serving angle | [Continuous batching](/ainternals/blog/continuous-batching-and-scheduling/) |

## Lab — Budget the window

<div class="lab">

### Lab — Allocate 8k

Assume an 8k context. Reserve ~1k for the reply. Split the rest among system prompt, retrieved docs, and tool schemas. Write the budgets down before building a feature.

**Expect:** tool JSON and RAG chunks eat the window faster than prose. That allocation is a product decision.

</div>

## Keep reading

- [Tokenization and chat templates](/ainternals/blog/tokenization-and-chat-templates/)
- [Context engineering for agents](/ainternals/blog/context-engineering-for-agents/)
