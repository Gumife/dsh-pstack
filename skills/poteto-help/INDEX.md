# pstack skill index

本文件由 `node build-index.mjs` 自动生成，勿手改。共 60 个技能：16 个热技能（模型可用 `skill` 工具直接加载），44 个冷技能（模型用 `read` 读取对应文件，路径相对本文件所在的 `poteto-help` 目录）。

选择规则：先按任务匹配描述，只加载最匹配的 1-2 个技能；不要批量读取全部技能。热技能用 `skill` 工具按名字加载；冷技能用 `read` 读取 `../<name>/SKILL.md`。

## 热技能（skill 工具）

- **benchmark-checklist** — 要跑性能测试或报告提速/回归数字时 → 先审测量是否可信再报数。
- **bro** — 用户说说人话、别用术语、再简单点时 → 把上一条回复用大白话重说。
- **how** — 问这段代码怎么跑、该放哪个包或哪一层，改代码前想摸清结构时 → 解释运行路径与归属；不问设计取舍，那是 why。
- **in-your-own-words** — 用户说用你自己的话复述我要什么，或需求模糊需要先对齐时 → 复述目标与要解决的问题。
- **ketchup** — 用户说追平进度、我离开后改了啥、现在等我定什么时 → 用大白话汇总并列出待拍板事项。
- **no-prose** — 用户说别写一堆提示词约束、把规则变成代码时 → 把散文式约束改成类型、lint、测试并裁掉冗余。
- **poteto-help** — 用户问 pstack 怎么用、该用哪个技能或 playbook，或你不确定该用哪个 pstack 技能时 → 先用 pstack_skill_search 检索候选，再加载选中技能。
- **poteto-mode** — 用户让你实际动手做事时（修 bug、加功能、重构、排查报错、写测试、性能优化、代码评审、多步改动、查清某个问题的原因）→ 默认用本技能，按任务选 playbook 走流程并调度其他技能；闲聊、纯问答、单步小改不用。
- **recall** — 用户说回忆一下、我上次干到哪了、恢复上下文时 → 从聊天记录与共享记录重建当前状态。
- **setup-pstack** — 用户说配置 pstack 模型、设推理预算，或首次使用 pstack 前 → 检测 DSH 当前授权路由并写模型配置。
- **sharpen** — 用户说把任务改深点、别扩大范围时 → 把需求改深而非改大，并重写提示词。
- **show-me-your-work** — 长任务或无人值守时 → 写一份决策日志（做了什么、为什么、证据、结果）供复核。
- **teach** — 用户说教我这块、帮我真搞懂 X 时 → 串起 how 和 why，写成一份能看懂的讲解。
- **technical-writing** — 写或审文档、RFC、README、PR 描述时 → 按 Diátaxis 与 Google 开发文档风格给标准。
- **unslop** — 用户说去掉 AI 味、别写得像模板、润色得自然点时 → 删除套话与模板表达，保留原意和语气。
- **why** — 问为什么这么设计、当初怎么选，或查回归与复盘时 → 给带依据的决策与取舍；不问运行时行为，那是 how。

## 冷技能（read ../<name>/SKILL.md）

- **architect** — Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills in. Use for /architect, 'architect this', 'design this', or non-trivial work where jumping to code would lock in the wrong shape.
- **arena** — Spawn N parallel candidates at the same task, pick a base, graft the strongest parts of the losers into it. Use for /arena, 'arena this', 'throw it in the arena', or when one attempt at a non-trivial artifact would lock in the wrong shape.
- **automate-me** — Use for "automate me", "create/update/refresh my -mode skill", "turn/capture my preferences or working style into a skill", or wanting agents to follow how the user works. Drafts or revises a personal -mode skill with the session's skill-authoring guidance and the unslop skill, optionally pulling fresh evidence from recent session transcripts.
- **blast-radius** — Find what a change could break somewhere else before it ships, beyond the diff, and prove the one fact it's safe because of by running real code instead of writing it up. Use for 'blast radius of X', 'what could this break', or reviewing a small diff you don't trust.
- **correct** — Find the mistakes agents keep repeating in this repo and make each one impossible. Try architecture first, then types, then a lint whose error names the fix, then a test, and write docs last. Prove each check fails on a real past mistake. Repeat this each time the operator corrects you. Use for /correct.
- **create-formal-verification-skill** — Generate a project-local skill that formally verifies the code where a bug costs the most and tests reach the least, in any language, with whichever verification tool fits. Use for /create-formal-verification-skill, "model-check this race", "prove this invariant", or when concurrency, retries, state machines, parsers, or unsafe code need more than tests.
- **create-verification-skill** — Generate a project-local verification skill that drives your app the way a user does — any language, framework, or platform. Use for /create-verification-skill, "make a control skill for this repo", or when a project has no scripted way to prove UI/CLI/service behavior.
- **figure-it-out** — Design an auditable playbook when no narrower one fits: a large migration, an ambitious multi-part change, or work a human reviews after stepping away. Scales rigor to the task, runs a hypothesis loop, and logs decisions. Use for /figure-it-out or 'figure it out'.
- **interrogate** — Use for "interrogate", "adversarial review", "multi-model review", "challenge this", "stress test this code", "find blind spots", or "tear this apart". Adversaries try to break a change or design, and only findings proven by a run survive.
- **ketchup-video** — Catch the user up like /ketchup, with a short subtitled video of slides for what happened and the waiting calls as text under it. Use for /ketchup-video.
- **maintain-formal-verification-skill** — Bring a project's formal verification back in line with the code after the code changes: find the commits that touched verified code, update the model, harness, or properties to describe the code as it is now, rerun, and say whether each failure is drift in the verification or a bug in the code. Use for /maintain-formal-verification-skill, "is the model still true to the code", or after merges and refactors that touched verified code without rechecking it.
- **maintain-verification-skill** — Periodic pass that keeps a project's verification skill and feature map honest: parallel source readers per feature, one live session driving every feature, at most one PR of proven corrections. Use for /maintain-verification-skill or "audit the verify skill".
- **make-bot-ui** — Use when building a custom UI (page, dashboard, buttons) that should wake a bot over a webhook, when the user must provide a webhook sender key, or when exposing that UI on Tailscale.
- **no-comments** — Spawn Comment Sicko, fix accepted findings, and offer encodings for claimed constraints.
- **principle-attack-the-premise** — Apply when two or more fixes that share one premise have failed the same gate. Write the premise down and test it directly before you write another fix that assumes it.
- **principle-boundary-discipline** — Apply when wiring validation, error handling, or framework adapters. Concentrate guards at system boundaries (CLI, config, network, external APIs); trust internal types and keep business logic in pure functions.
- **principle-build-the-lever** — Apply to any non-trivial work, not just bulk work: edits, migrations, analyses, checks. Build the tool that does it or proves it (codemod, script, generator, or a skill your `subagent` children follow) instead of working by hand. The tool is the artifact a reviewer can rerun.
- **principle-encode-lessons-in-structure** — Apply when you catch yourself writing the same instruction a second time, or notice a recurring correction. Encode the rule as a lint, metadata flag, runtime check, or script instead of more text.
- **principle-exhaust-the-design-space** — Apply when facing a novel UI interaction or architectural decision with no precedent in the codebase. Build 2-3 competing prototypes and compare side by side before committing.
- **principle-experience-first** — Apply when product, UX, or feature-scope tradeoffs come up. Choose user delight over implementation convenience; ship fewer polished features over more rough ones.
- **principle-explain-the-number** — Apply before you measure, and before you trust, report, or act on a number you measured: a speedup, a regression, a throughput, a latency, or an eval result. Find what limits it, and rule out that it measured something other than the work you think.
- **principle-fix-root-causes** — Apply when debugging. Trace each symptom back to the first place the system went wrong and fix it there. A guard is a fix only when the state it handles is legitimate.
- **principle-foundational-thinking** — Apply before writing logic: choosing core types and data structures, sequencing scaffold-vs-feature work, asking what concurrent actors share. Get the data structures right so downstream code becomes obvious.
- **principle-guard-the-context-window** — Apply when context is filling up: large outputs, long files, repeated reads, fan-out planning. Route bulk to `subagent` children; keep summaries in the main thread, not raw payloads.
- **principle-laziness-protocol** — Apply when refactoring, evaluating diff size, or tempted to add abstractions, layers, or signal threading. Bias toward deletion and the smallest change that solves the problem.
- **principle-make-operations-idempotent** — Apply when designing commands, lifecycle steps, or processing loops that run amid crashes, restarts, and retries. Converge to the same end state regardless of partial prior runs.
- **principle-migrate-callers-then-delete-legacy-apis** — Apply when introducing a new internal API while old callers still exist. Migrate callers and delete the old API in the same wave instead of preserving compatibility layers.
- **principle-minimize-reader-load** — Apply when reviewing or shaping code that's hard to trace. Count layers between question and answer, and hidden state in the reader's head; collapse one-caller wrappers and shrink mutable scope.
- **principle-model-the-domain** — Apply when writing stateful logic, or when code branches a lot or repeats a shape assumption across files.
- **principle-never-block-on-the-human** — Apply when tempted to ask 'should I do X?' on reversible work.
- **principle-outcome-oriented-execution** — Apply during planned rewrites and migrations with explicit phase boundaries. Converge on the target architecture; don't preserve smooth intermediate states with throwaway compatibility code.
- **principle-prove-it-works** — Apply after completing a task, before declaring done. Verify against the real artifact (run the feature, read the actual value, inspect the diff), not a proxy, self-report, or 'it compiles.'
- **principle-redesign-from-first-principles** — Apply when integrating a new requirement into an existing design.
- **principle-separate-before-serializing-shared-state** — Apply when concurrent actors might write to the same file, branch, key, or state object. Eliminate the sharing first; serialize structurally only when one shared writer is a real invariant.
- **principle-sequence-verifiable-units** — Apply to multi-step work (sweeps, migrations, runs of similar edits) and to how you stack commits and PRs. Break work into small units that each end in a verifiable state, check each before the next, and order delivery so the sequence proves itself to a reviewer.
- **principle-subtract-before-you-add** — Apply when sequencing an addition, refactor, or rewrite. Remove dead code, redundant validators, and stub references first, then build on the simpler base.
- **principle-test-behavior-not-implementation** — Apply when you write, change, or keep a test. Assert what the code's users can observe, so that the test fails when that behavior breaks and keeps passing when only the internals change.
- **principle-type-system-discipline** — Apply when designing types, reviewing a function signature, or writing code in any statically-typed language. Make illegal states unrepresentable, brand semantic primitives, parse external data at boundaries, exhaust variants, derive from authoritative schemas.
- **pstack-reframe** — Teach the expert words for what the operator is building, borrow words from neighboring fields that solved the same problem, then rewrite their description with them. Use for /reframe.
- **reflect** — Mine the active transcript for durable learnings and route each to a concrete edit on an existing skill. Use when the user says reflect.
- **statechart** — Check a TLA+ model with TLC or a Lean 4 proof and draw it as Mermaid. Report shortest bug paths for TLA+, and plain-English lemma graphs, proof trees, gaps, failing steps, native code, and custom axioms for Lean 4. Use for /statechart.
- **swarm** — Fan out N parallel workers, drain them, and return one report. Use for /swarm, 'swarm this', or parallel coverage, races, gauntlets, and exploration.
- **tdd** — Use only when the user explicitly asks for TDD, a failing test, or a regression test, OR when the bug has an obvious cheap local test target. Skip when the test path is unclear, expensive, integration-heavy, or not requested.
- **typescript-best-practices** — TypeScript best practices. Use when reading or editing any .ts or .tsx file; load this skill by name, because DSH has no path auto-attach.
