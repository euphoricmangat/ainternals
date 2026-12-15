---
title: 'RAG as a retrieval tool'
description: 'Retrieval is a tool call — passive or agent-chosen — not a separate religion.'
pubDate: 2026-12-15
topic: rag
difficulty: intermediate
tags: ['RAG', 'retrieval', 'agents', 'tools']
---

**RAG** means: fetch text, then generate. In agent terms it is either a fixed preprocess step or a **tool the model can call**.

## Two shapes

```mermaid
flowchart TB
  subgraph passive [Passive RAG]
    Q1[Question] --> Ret1[Retrieve always]
    Ret1 --> Gen1[Generate]
  end
  subgraph active [Agentic retrieval]
    Q2[Question] --> Dec[Model]
    Dec --> Ret2[retrieve tool]
    Ret2 --> Dec
    Dec --> Ans[Answer]
  end
```

## How it works

Passive RAG: embed query → top-k chunks → stuff into context → answer. Agentic RAG: the model decides when to search, maybe reformulates queries, maybe retrieves twice ([ReAct loop](/ainternals/blog/react-and-tool-calling-loop/)).

Quality levers: chunking, metadata filters, hybrid lexical+vector search, citation prompts. Failure modes: retrieval miss, context stuffing, outdated indexes. Eval retrieval separately from generation ([eval harnesses](/ainternals/blog/eval-harnesses-for-llm-apps/)).

## Landmarks

| Piece | Where |
| --- | --- |
| Classic RAG | Lewis et al. RAG paper |
| Agent view | Tool-use surveys — RAG as passive tool use |
| Embeddings | [Embeddings basics](/ainternals/blog/embeddings-and-similarity-basics/) |

## Lab — Passive vs generate

<div class="lab">

### Lab — Two failure tickets

Write one example where retrieval failed (wrong docs) and one where retrieval was fine but the model ignored them. What would you measure for each?

**Expect:** hit-rate @k vs faithfulness/citation errors — different dashboards.

</div>

## Keep reading

- [Embeddings and similarity basics](/ainternals/blog/embeddings-and-similarity-basics/)
- [Context engineering for agents](/ainternals/blog/context-engineering-for-agents/)
