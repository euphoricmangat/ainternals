---
title: 'Tokenization and chat templates'
description: 'Why token counts matter, and how roles become special tokens before the model sees them.'
pubDate: 2026-12-15
topic: foundations
difficulty: intro
tags: ['tokenizer', 'chat-template', 'BPE', 'context']
---

Billing, context limits, and “why did the model ignore my system prompt?” often reduce to **tokenization** and the **chat template**.

## Pieces

```mermaid
flowchart LR
  Msg[Messages roles] --> Template[Chat template]
  Template --> Tok[Tokenizer]
  Tok --> IDs[Token IDs]
  IDs --> Model
```

## How it works

**Tokenizers** (often BPE / SentencePiece style) split text into subword IDs. One English word can be one token or many; code and other languages skew counts. The API’s “token” is this ID, not a word.

**Chat templates** wrap `system` / `user` / `assistant` (and tool) messages into the exact string or token pattern the model was trained on — special tokens, headers, end markers. If you bypass the template, you are speaking the wrong dialect.

Providers hide the template in chat completions. Local stacks (Hugging Face `apply_chat_template`, llama.cpp chat formats) make it visible. Multimodal and tool-call messages add more reserved tokens.

## Landmarks

| Piece | Where |
| --- | --- |
| Count tokens | Provider token counters / `tiktoken` for some OpenAI models |
| Templates | Hugging Face `tokenizer.apply_chat_template` |
| Special tokens | Model card / `tokenizer_config.json` |

## Lab — Count before you ship

<div class="lab">

### Lab — Token length surprise

Take a 200-word English paragraph and a 200-line code snippet. Count tokens with your provider’s counter or `tiktoken` if it applies.

**Expect:** code and punctuation-heavy text often use more tokens than “word count” suggests. That is your real context and cost unit.

</div>

## Keep reading

- [How LLMs generate tokens](/ainternals/blog/how-llms-generate-tokens/)
- [Context windows and attention cost](/ainternals/blog/context-windows-and-attention-cost/)
