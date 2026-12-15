---
title: 'Quantization for serving'
description: 'Shrink weights (and sometimes KV) so more model fits on the GPU — with quality tradeoffs.'
pubDate: 2026-12-15
topic: inference
difficulty: intermediate
tags: ['quantization', 'AWQ', 'GPTQ', 'FP8']
---

Serving bigger models on fewer GPUs usually means **quantization**: store weights in fewer bits (INT8, INT4, FP8, …).

## Map

```mermaid
mindmap
  root((Quantization))
    Weight_only
      GPTQ
      AWQ
    FP8_training_serving
    KV_quant
    Quality_vs_speed
```

## How it works

Full precision (FP16/BF16) weights dominate memory. Weight-only methods calibrate on a small dataset and pack INT4/INT8 weights with scales; matmuls dequantize on the fly or use integer kernels. **AWQ** / **GPTQ** are common post-training recipes. Some stacks use **FP8** for weights and activations on hardware that likes it. Separately, **KV cache quantization** shrinks the growing cache during decode.

Tradeoffs: throughput and fit vs perplexity / task regressions. Always eval on *your* tasks, not only WikiText. Interview stance: quantization is a serving lever, not free accuracy.

## Landmarks

| Piece | Where |
| --- | --- |
| GPTQ / AWQ | original papers + Hugging Face / vLLM quant docs |
| FP8 | hardware + framework release notes |
| Eval | [Evaluating agents](/ainternals/blog/evaluating-agents/) mindset — measure task quality |

## Lab — Ask the right question

<div class="lab">

### Lab — Fit check

A 70B FP16 model needs roughly >130GB just for weights. How many 80GB GPUs is that before KV/activations? What does INT4 change qualitatively?

**Expect:** multi-GPU shard in FP16; INT4 can collapse toward fewer GPUs. Exact math varies — the *question* is what hiring managers want.

</div>

## Keep reading

- [Serving stack: vLLM sketch](/ainternals/blog/serving-stack-vllm-sketch/)
- [Prompt vs fine-tune tradeoffs](/ainternals/blog/prompt-vs-finetune-tradeoffs/)
