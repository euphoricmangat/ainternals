---
title: 'Prompt vs fine-tune tradeoffs'
description: 'When to stay in context — and when weights are worth it.'
pubDate: 2026-12-15
topic: radar
difficulty: intro
tags: ['prompting', 'finetune', 'LoRA', 'job-ready']
---

Radar / product decision: most teams over-fine-tune or under-prompt. Know the fork.

## Decision sketch

```mermaid
flowchart TB
  Need[New behavior] --> Q{Stable format / domain voice?}
  Q -->|No try first| Prompt[Prompts skills RAG]
  Q -->|Yes high volume| FT[Fine-tune / LoRA]
  Prompt -->|Fails eval| FT
```

## How it works

**Prompts, skills, RAG, and tools** change behavior without training: fast iteration, easy rollback, pay per token. **Fine-tuning** (full or LoRA) bakes style, format, or domain into weights: better when the behavior is stable, high-volume, and hard to stuff into context — at the cost of data, eval, and redeploys.

Hiring stance: try the cheaper loop first; fine-tune when eval proves the prompt path is saturated.

## Landmarks

| Piece | Where |
| --- | --- |
| LoRA | LoRA paper / PEFT docs |
| Prompt path | [Context engineering](/ainternals/blog/context-engineering-for-agents/) |
| Prove it | [Eval harnesses](/ainternals/blog/eval-harnesses-for-llm-apps/) |

## Lab — Pick a lane

<div class="lab">

### Lab — Two tickets

(1) “Always answer in our JSON invoice schema.” (2) “Know our 40-page internal policy updated weekly.” Prompt/RAG or fine-tune first?

**Expect:** (1) structured output / prompt may suffice; (2) RAG beats fine-tune for weekly-changing docs.

</div>

## Keep reading

- [Structured outputs and function schemas](/ainternals/blog/structured-outputs-and-function-schemas/)
- [RAG as a retrieval tool](/ainternals/blog/rag-as-retrieval-tool/)
