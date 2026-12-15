---
title: 'How LLMs generate tokens'
description: 'Decode loop, logits, and sampling — what a chat API is doing under the hood.'
pubDate: 2026-12-15
topic: foundations
difficulty: intro
tags: ['llm', 'tokens', 'sampling', 'decode']
---

Job interviews and production debugging both start here: the model does not “think a paragraph.” It repeatedly picks **one next token**.

## The loop

```mermaid
sequenceDiagram
  participant Prompt
  participant Model
  participant Sample as Sampler
  Prompt->>Model: tokens so far
  Model->>Sample: logits for next position
  Sample->>Prompt: append one token
  Note over Prompt,Sample: repeat until stop / max tokens
```

## How it works

1. The prompt is turned into token IDs (see [tokenization](/ainternals/blog/tokenization-and-chat-templates/)).
2. The model runs a forward pass and produces a **logit** vector over the vocabulary for the next position.
3. A **sampler** turns logits into a token: greedy (argmax), temperature softmax, top-k, top-p, or provider-specific combos.
4. That token is appended. Step 2–3 repeat. This is the **decode** loop.

Stop conditions: special end-of-sequence token, max output length, or an API stop sequence. Streaming APIs flush tokens as they are chosen; the loop is the same.

## Landmarks

| Idea | Where to look |
| --- | --- |
| Sampling knobs | OpenAI / Anthropic API docs — `temperature`, `top_p`, `max_tokens` |
| Autoregressive decode | Any decoder-only transformer overview |
| Logits → probs | Softmax over vocabulary |

## Lab — Feel sampling

<div class="lab">

### Lab — Same prompt, different temperature

Call any chat API twice with the same prompt: once with `temperature: 0` (or the provider’s “deterministic” setting), once with `temperature: 1`. Compare length and wording.

**Expect:** low temperature collapses toward a single likely continuation; high temperature wanders. That is sampling, not a different model.

</div>

## Keep reading

- [Tokenization and chat templates](/ainternals/blog/tokenization-and-chat-templates/)
- [Prefill vs decode](/ainternals/blog/prefill-vs-decode/)
