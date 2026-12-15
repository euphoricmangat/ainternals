---
title: 'Speculative decoding'
description: 'Draft many tokens cheaply, verify with the big model in one pass.'
pubDate: 2026-12-15
topic: inference
difficulty: intermediate
tags: ['speculative-decoding', 'draft-model', 'latency']
---

Decode is memory-bound. **Speculative decoding** spends cheap draft work to propose several tokens, then checks them with the target model in parallel.

## Flow

```mermaid
sequenceDiagram
  participant Draft
  participant Target
  Draft->>Draft: propose k tokens
  Draft->>Target: verify in one forward
  Target-->>Draft: accept prefix / sample rejection
```

## How it works

A smaller **draft** model (or n-gram / Medusa-style heads) proposes \(k\) tokens. The **target** model scores those positions in one forward pass and accepts the longest prefix that matches its distribution (with correct rejection sampling so the output distribution stays faithful). On rejection, it emits a true target token and continues.

Wins when drafts are often right (code, repetitive style). Loses when drafts thrash — verification cost exceeds benefit. Engines reserve KV slots for speculative lookahead carefully so rejected guesses are not shared as prefix cache.

## Landmarks

| Piece | Where |
| --- | --- |
| Algorithm | Leviathan et al. / Chen et al. speculative decoding papers |
| Serving | vLLM speculative decoding docs |
| Tradeoff | Draft accept rate vs overhead |

## Lab — When to bother

<div class="lab">

### Lab — Accept-rate intuition

If the draft is wrong on token 1 half the time, does \(k=8\) help?

**Expect:** little — you rarely accept a long prefix. Speculative decoding needs a draft that is *usually* locally right.

</div>

## Keep reading

- [Prefill vs decode](/ainternals/blog/prefill-vs-decode/)
- [Continuous batching and scheduling](/ainternals/blog/continuous-batching-and-scheduling/)
