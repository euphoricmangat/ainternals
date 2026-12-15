---
title: 'Multi-agent patterns sketch'
description: 'When more than one role helps — and when it is theatre.'
pubDate: 2026-12-15
topic: agents
difficulty: intermediate
tags: ['multi-agent', 'orchestration', 'roles']
---

Multi-agent demos look impressive. Jobs care whether **roles + handoffs** beat one ReAct loop on cost and reliability.

## Patterns

```mermaid
flowchart LR
  Planner --> Worker1
  Planner --> Worker2
  Worker1 --> Critic
  Worker2 --> Critic
  Critic --> Final[Final answer]
```

## How it works

Common shapes: planner/worker, debate, critic/reviewer, specialist routers. Each “agent” is usually the same model with a different system prompt and tool subset. Communication is messages or a shared scratchpad.

Use when tasks parallelize cleanly or need a separate review pass. Avoid when a single tool loop with good context engineering would do — extra agents multiply tokens, failure modes, and latency. Surveys (e.g. arXiv:2504.01963) stress orchestration and communication costs.

## Landmarks

| Piece | Where |
| --- | --- |
| Single vs multi | arXiv:2404.11584 |
| MAS survey | arXiv:2504.01963 |
| Default | [ReAct loop](/ainternals/blog/react-and-tool-calling-loop/) first |

## Lab — Justify two agents

<div class="lab">

### Lab — One sentence ROI

Pick a task that deserves a critic agent. Write one sentence: what failure the critic catches that the worker systematically misses.

**Expect:** if you cannot name the failure, you do not need the critic.

</div>

## Keep reading

- [ReAct and the tool-calling loop](/ainternals/blog/react-and-tool-calling-loop/)
- [Evaluating agents](/ainternals/blog/evaluating-agents/)
