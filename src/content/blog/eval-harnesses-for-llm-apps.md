---
title: 'Eval harnesses for LLM apps'
description: 'Treat prompts like code — golden sets, graders, and CI that catch regressions.'
pubDate: 2026-12-15
topic: radar
difficulty: intermediate
tags: ['eval', 'harness', 'CI', 'job-ready']
---

Radar / hiring signal: teams that ship LLM features without a harness cannot tell if a prompt change helped.

## Loop

```mermaid
flowchart LR
  Cases[Golden cases] --> Run[Run app / agent]
  Run --> Grade[Grade]
  Grade --> Report[Pass fail + diffs]
  Report --> CI[CI gate]
```

## How it works

Keep a versioned set of inputs and expected behaviors. Run the chain (or recorded tool stubs). Grade with exact match, regex, structured field checks, or careful LLM-as-judge. Fail the build on regressions. Start tiny (20 cases) covering the bugs you already know.

Interview talking point: eval is product infrastructure, not a research side quest.

## Landmarks

| Piece | Where |
| --- | --- |
| Practice | Promptfoo, DeepEval, custom pytest harnesses |
| Agent metrics | [Evaluating agents](/ainternals/blog/evaluating-agents/) |

## Lab — Five golden cases

<div class="lab">

### Lab — Sketch a suite

Write five one-line test cases for a FAQ bot (include one adversarial / off-topic). Mark how you’d grade each.

**Expect:** at least one case that should *refuse* or deflect — safety belongs in the harness.

</div>

## Keep reading

- [Evaluating agents](/ainternals/blog/evaluating-agents/)
- [What's new](/ainternals/whats-new/)
