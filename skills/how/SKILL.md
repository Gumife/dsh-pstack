---
name: how
description: 问这段代码怎么跑、该放哪个包或哪一层，改代码前想摸清结构时 → 解释运行路径与归属；不问设计取舍，那是 why。
---

# How

Explore the codebase to answer "how does X work?" questions.

If the scope is ambiguous, state your interpretation and explore. The user can redirect.

## 1. Explain

Spawn one read-only `subagent` that explores and explains in one pass. It runs in the background, and its completion notice arrives on its own, so do not poll. If `subagent` is not mounted, use the `subagent` tool with the same brief; it cannot select a preset or a model. Give it the user's question, the instruction "Do not modify files.", and this brief:

> You are writing an architectural explanation for a senior engineer. Explore the codebase and write an explanation that a senior engineer unfamiliar with this area could read and walk away with a solid mental model. They should understand the architecture well enough to start working in it confidently. You have read-only access to the codebase.

## 2. Present

Present the subagent's output. Light edits for clarity or context from the conversation are fine. Do not substantially rewrite it.
