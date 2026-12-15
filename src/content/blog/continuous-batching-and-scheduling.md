---
title: 'Continuous batching and scheduling'
description: 'Rebuild the batch every step — finished sequences leave, new ones join.'
pubDate: 2026-12-15
topic: inference
difficulty: deep
tags: ['batching', 'Orca', 'scheduler', 'throughput']
---

Static batching waits for the slowest sequence. **Continuous batching** (Orca-style) reschedules after each decode step so GPUs stay busy.

## Contrast

```mermaid
flowchart TB
  subgraph static [Static batch]
    S1[All start] --> S2[All finish]
  end
  subgraph cont [Continuous]
    C1[Step N] --> C2[Evict done]
    C2 --> C3[Admit waiting]
    C3 --> C1
  end
```

## How it works

After each forward step, completed requests free their **KV blocks**. The scheduler pulls waiting prefills (sometimes **chunked prefills**) into the token budget and keeps running decodes. Prefill is compute-heavy; decode is bandwidth-heavy — modern schedulers mix them carefully.

vLLM V1-style loops: prioritize running decodes, call the KV manager to `allocate_slots`, then admit waiting work until the token budget is spent. If memory is tight, preempt or delay admission rather than OOM.

Interview line: continuous batching is about **iteration-level** scheduling, not “one HTTP batch.”

## Landmarks

| Piece | Where |
| --- | --- |
| Orca | paper — iteration-level continuous batching |
| vLLM scheduler | vLLM V1 scheduler / anatomy blog |
| Survey | arXiv:2506.21901 |

## Lab — Explain the straggler

<div class="lab">

### Lab — Why static batching hurts

Four requests; three finish in 20 tokens, one wants 500. In static batching, when do the three return? In continuous batching?

**Expect:** static holds them until 500; continuous can return the three early and reuse their memory. That is the product latency win.

</div>

## Keep reading

- [KV cache and PagedAttention](/ainternals/blog/kv-cache-and-pagedattention/)
- [Serving stack: vLLM sketch](/ainternals/blog/serving-stack-vllm-sketch/)
