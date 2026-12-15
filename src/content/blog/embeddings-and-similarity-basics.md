---
title: 'Embeddings and similarity basics'
description: 'Vectors for meaning — enough to build RAG without the mythology.'
pubDate: 2026-12-15
topic: foundations
difficulty: intro
tags: ['embeddings', 'similarity', 'RAG', 'vector']
---

Search and RAG need a way to say “these texts are about the same thing.” **Embeddings** map text to vectors; **similarity** ranks neighbors.

## Flow

```mermaid
sequenceDiagram
  participant Doc as Documents
  participant Emb as Embedding model
  participant Idx as Vector index
  participant Q as Query
  Doc->>Emb: embed chunks
  Emb->>Idx: store vectors
  Q->>Emb: embed question
  Emb->>Idx: nearest neighbors
  Idx-->>Q: top-k chunks
```

## How it works

An embedding model returns a fixed-size float vector per string (or chunk). Training pulls related texts together in that space. At query time you embed the question and take **cosine similarity** or dot product against stored vectors (often via FAISS, pgvector, etc.).

Chunking matters more than fancy indexes at small scale: too-large chunks dilute the match; too-small chunks lose context. Embeddings are not a knowledge base — they only retrieve; the LLM still has to read the snippets ([RAG as a tool](/ainternals/blog/rag-as-retrieval-tool/)).

## Landmarks

| Piece | Where |
| --- | --- |
| Embed APIs | OpenAI / Voyage / open embedding model cards |
| Similarity | Cosine similarity / inner product |
| Stores | pgvector, FAISS, cloud vector DBs |

## Lab — Rank three sentences

<div class="lab">

### Lab — Nearest neighbor by hand

Embed: (1) “How do I reset my password?” (2) “Password reset email link” (3) “Best espresso machines 2024.” Compare cosine similarity of 1–2 vs 1–3 with any embedding API.

**Expect:** 1–2 scores higher. That is the whole retrieval idea.

</div>

## Keep reading

- [RAG as a retrieval tool](/ainternals/blog/rag-as-retrieval-tool/)
- [Context windows and attention cost](/ainternals/blog/context-windows-and-attention-cost/)
