---
title: 'Memory for agents'
description: 'Scratchpad, session history, and long-term stores — what persists across turns.'
pubDate: 2026-12-15
topic: agents
difficulty: intermediate
tags: ['memory', 'agents', 'session', 'vector']
---

“Memory” in demos is usually one of three boring boxes. Naming them avoids magical thinking.

## Kinds

```mermaid
flowchart LR
  Scratch[Scratchpad in-context] --> Session[Session message log]
  Session --> Long[Long-term store]
```

| Kind | Lifetime | Typical implementation |
| --- | --- | --- |
| Scratchpad | This loop | Hidden thoughts / tool traces in messages |
| Session | This chat | Message array / thread store |
| Long-term | Across chats | DB, vector store, summaries |

## How it works

Everything the model “remembers” in-session must enter the **context window** somehow. Long-term memory is retrieval: write summaries or facts out, read them back later ([RAG](/ainternals/blog/rag-as-retrieval-tool/)). Compaction (summarize old turns) trades fidelity for space.

Risks: storing secrets, stale facts, and unbounded growth. Product decision: what is allowed to persist, and who can reset it.

## Landmarks

| Piece | Where |
| --- | --- |
| Session APIs | Threads / conversations in provider APIs |
| Long-term | Vector DB + metadata; plain SQL often enough |
| Context limits | [Context windows](/ainternals/blog/context-windows-and-attention-cost/) |

## Lab — Classify three features

<div class="lab">

### Lab — Which memory?

(1) “Remember my name in this chat,” (2) “Remember my preferred IDE across months,” (3) “Chain-of-thought before a tool call.” Assign scratch / session / long-term.

**Expect:** 1 session, 2 long-term, 3 scratchpad. Clear labels beat buzzwords.

</div>

## Keep reading

- [Context engineering for agents](/ainternals/blog/context-engineering-for-agents/)
- [RAG as a retrieval tool](/ainternals/blog/rag-as-retrieval-tool/)
