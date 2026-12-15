---
title: 'KV cache and PagedAttention'
description: 'Reuse attention state across decode steps — and page it like virtual memory.'
pubDate: 2026-12-15
topic: inference
difficulty: deep
tags: ['KV-cache', 'PagedAttention', 'vLLM', 'memory']
---

Without a **KV cache**, every new token would redo attention over the whole prompt. With naive contiguous caches, batching different lengths wastes GPU memory. **PagedAttention** (vLLM) fixes the packing problem.

## Idea

```mermaid
flowchart TB
  subgraph req [Request]
    T1[Tokens]
  end
  subgraph blocks [KV block table]
    B0[Block0]
    B1[Block1]
    B2[Block2]
  end
  T1 --> B0
  T1 --> B1
  T1 --> B2
```

## How it works

For each layer, attention needs **keys** and **values** for prior tokens. Decode appends one token’s K/V instead of recomputing the prompt. Memory grows with layers × heads × sequence × precision — this often dominates serving RAM.

**PagedAttention** stores KV in fixed-size **blocks** (e.g. 16 tokens) and maps each request to a list of block IDs — like virtual memory pages. Requests share a pool; finished requests free blocks; prefix caching can reuse identical prompt prefixes across jobs.

Landmarks in vLLM-style engines: a KV manager with `allocate_slots` / free lists, and attention kernels that index via the block table instead of one huge contiguous tensor per sequence.

## Landmarks

| Piece | Where |
| --- | --- |
| PagedAttention paper | arXiv — Efficient Memory Management for LLM Serving (vLLM) |
| Engineering walk | vLLM blog — anatomy of a high-throughput inference system |
| Survey | arXiv:2506.21901 — Survey of LLM Inference Systems |

## Lab — Why paging helps

<div class="lab">

### Lab — Fragmentation sketch

Draw two sequences of lengths 5 and 17 tokens with block size 16. Count blocks if each sequence needs contiguous allocation sized to the max batch length vs paged blocks.

**Expect:** contiguous padding wastes space; paged blocks charge near the real length. That waste is why naive batching OOMs early.

</div>

## Keep reading

- [Prefill vs decode](/ainternals/blog/prefill-vs-decode/)
- [Continuous batching and scheduling](/ainternals/blog/continuous-batching-and-scheduling/)
