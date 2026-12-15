---
title: 'Structured outputs and function schemas'
description: 'JSON schemas for tools and responses — so runtimes can parse without hoping.'
pubDate: 2026-12-15
topic: tools
difficulty: intermediate
tags: ['JSON-schema', 'function-calling', 'structured-output']
---

Agents break when the model returns poetry instead of arguments. **Schemas** make the contract explicit.

## Contract

```mermaid
flowchart LR
  Schema[JSON Schema] --> API[Chat API tools]
  API --> Model
  Model --> Call[name + arguments]
  Call --> Validate[Runtime validate]
  Validate --> Tool
```

## How it works

Tool definitions include name, description, and a JSON Schema for parameters. The model emits a structured call; the client parses and validates before execution. **Structured outputs** for final answers work the same way when you need a typed object (not a tool).

Descriptions are part of the prompt — vague tool docs cause wrong calls. Too many tools crowd the context ([progressive discovery](/ainternals/blog/mcp-and-tool-servers/)). Strict mode / constrained decoding reduces invalid JSON when the provider supports it.

## Landmarks

| Piece | Where |
| --- | --- |
| Function calling | Provider tool/function docs |
| Schema | JSON Schema draft used by your API |
| Failures | validation errors, retries, repair prompts |

## Lab — Write one schema

<div class="lab">

### Lab — `search_docs`

Define a tool `search_docs` with properties `query` (string, required) and `top_k` (integer, 1–20, default 5). Reject a model call missing `query`.

**Expect:** validation is a runtime concern — never trust raw model text as executable input.

</div>

## Keep reading

- [ReAct and the tool-calling loop](/ainternals/blog/react-and-tool-calling-loop/)
- [MCP and tool servers](/ainternals/blog/mcp-and-tool-servers/)
