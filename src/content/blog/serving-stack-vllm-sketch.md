---
title: 'Serving stack: vLLM sketch'
description: 'Engine, scheduler, KV manager, worker — one mental model for LLM servers.'
pubDate: 2026-12-15
topic: inference
difficulty: deep
tags: ['vLLM', 'serving', 'engine', 'scheduler']
---

Whether you use vLLM, TensorRT-LLM, or a cloud endpoint, the **pieces rhyme**. vLLM is a concrete landmark.

## Stack

```mermaid
flowchart TB
  API[HTTP OpenAI-compatible] --> Engine
  Engine --> Sched[Scheduler]
  Sched --> KV[KV cache manager]
  Sched --> Worker[GPU worker]
  Worker --> Kernels[Paged attention kernels]
```

## How it works

1. **API layer** accepts chat/completions; turns them into internal requests.
2. **Engine** owns the loop: schedule → execute → sample → stream tokens.
3. **Scheduler** implements continuous batching: running decodes, waiting prefills, token budgets ([continuous batching](/ainternals/blog/continuous-batching-and-scheduling/)).
4. **KV manager** allocates/frees paged blocks ([PagedAttention](/ainternals/blog/kv-cache-and-pagedattention/)).
5. **Worker / model runner** builds attention metadata and runs the forward pass on GPU.

When debugging production: is the queue long (admission), KV full (memory), or kernels slow (decode)? Naming the layer is half the fix.

## Landmarks

| Piece | Where |
| --- | --- |
| Overview | vLLM docs + “anatomy of vLLM” blog |
| Scheduler | `vllm` V1 scheduler sources |
| Survey | arXiv:2506.21901 |

## Lab — Map your endpoint

<div class="lab">

### Lab — Black-box layers

For a hosted API you use, list which layers you *cannot* see (usually scheduler/KV) vs what you still control (prompt size, max tokens, concurrency).

**Expect:** you still own TTFT via prompt design even when the server is opaque.

</div>

## Keep reading

- [Prefill vs decode](/ainternals/blog/prefill-vs-decode/)
- [Quantization for serving](/ainternals/blog/quantization-for-serving/)
