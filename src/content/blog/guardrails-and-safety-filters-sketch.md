---
title: 'Guardrails and safety filters sketch'
description: 'Input/output filters and policy checks — practical safety without a full security track yet.'
pubDate: 2026-12-15
topic: radar
difficulty: intro
tags: ['guardrails', 'safety', 'filters', 'job-ready']
---

Radar stub: full AI-security curricula come later. You still need a **practical** mental model for demos and job screens.

## Layers

```mermaid
flowchart LR
  User --> InFilter[Input checks]
  InFilter --> Model
  Model --> OutFilter[Output checks]
  OutFilter --> User
```

## How it works

**Input filters** block jailbreaks, PII dumps, or disallowed topics before the model runs. **Output filters** catch leaked secrets, toxic text, or policy violations after. Tool gates (allowlists, confirmations) sit beside both. None of this replaces threat modeling for autonomous tool use — it is the minimum product layer.

Keep policies in code/config with eval cases ([eval harnesses](/ainternals/blog/eval-harnesses-for-llm-apps/)). Deep attack/defense content will land in a future security path.

## Landmarks

| Piece | Where |
| --- | --- |
| Provider tools | Moderation APIs / safety classifiers |
| App layer | Allowlists, human-in-the-loop for risky tools |
| Later | Dedicated AI-security path (TODO) |

## Lab — One risky tool

<div class="lab">

### Lab — Gate a refund

List two checks before an agent may call `create_refund`: who is authenticated, and max amount. Where does each check live — tool code or model prompt?

**Expect:** both in tool/runtime; prompts are not enforcement.

</div>

## Keep reading

- [Evaluating agents](/ainternals/blog/evaluating-agents/)
- [What's new](/ainternals/whats-new/)
