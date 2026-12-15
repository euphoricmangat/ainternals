---
title: 'Prefill vs decode'
description: 'TTFT vs tokens-per-second — two phases with different bottlenecks.'
pubDate: 2026-12-15
topic: inference
difficulty: intermediate
tags: ['prefill', 'decode', 'TTFT', 'latency']
---

Serving talk almost always splits into **prefill** (eat the prompt) and **decode** (emit tokens). Optimizing the wrong one wastes weeks.

## Two phases

```mermaid
flowchart LR
  Prompt[Prompt tokens] --> Prefill[Prefill]
  Prefill --> First[First output token]
  First --> Decode[Decode loop]
  Decode --> Stream[More tokens]
```

| Metric | Roughly measures |
| --- | --- |
| TTFT | Time to first token — dominated by prefill (+ queueing) |
| TPOT / tok/s | Time per output token — decode efficiency |

## How it works

**Prefill** runs the model over all prompt tokens (often heavily parallel on GPU compute). It builds the initial **KV cache**. **Decode** feeds one (or a few) new token(s) per step, reading the growing KV cache — usually **memory-bandwidth** bound because weights and KV must be loaded to produce little new work.

So: long prompts hurt TTFT; slow decode hurts streaming feel and throughput. Continuous batching mixes both in one engine ([scheduling](/ainternals/blog/continuous-batching-and-scheduling/)). Speculative decoding tries to advance decode in bigger steps ([speculative decoding](/ainternals/blog/speculative-decoding/)).

## Landmarks

| Idea | Where |
| --- | --- |
| Phase split | vLLM / inference surveys — prefill vs decode |
| Metrics | TTFT, inter-token latency, throughput |
| KV role | [KV cache and PagedAttention](/ainternals/blog/kv-cache-and-pagedattention/) |

## Lab — Name the bottleneck

<div class="lab">

### Lab — Symptom → phase

For each complaint, pick prefill or decode: (a) “first token takes 8s on a huge PDF prompt,” (b) “tokens drip slowly after a short prompt.”

**Expect:** (a) prefill / queueing, (b) decode (or GPU contention). Saying which phase is the interview answer.

</div>

## Keep reading

- [KV cache and PagedAttention](/ainternals/blog/kv-cache-and-pagedattention/)
- [Serving stack: vLLM sketch](/ainternals/blog/serving-stack-vllm-sketch/)
