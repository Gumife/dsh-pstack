# pstack trigger words

本文件由 `node build-index.mjs` 自动生成，勿手改。按技能列出触发词，供 `poteto-help` 在检索工具不可用时兜底匹配；完整说明见 INDEX.md。

## 热技能（skill 工具）

- **benchmark-checklist**：性能测试、基准测试、benchmark、提速、性能、回归数字、测量、跑分、耗时
- **bro**：说人话、大白话、别用术语、简单点、通俗、bro
- **how**：怎么跑、怎么工作、运行路径、该放哪、放哪个包、代码结构、how、代码怎么
- **in-your-own-words**：复述、用自己的话、我要什么、需求模糊、对齐、确认需求
- **ketchup**：追平进度、离开后、改了啥、待拍板、现在等我、ketchup、进度汇总
- **no-prose**：别写提示词、规则变成代码、散文、约束、no-prose、提示词约束、改成代码
- **poteto-help**：pstack怎么用、用哪个技能、哪个技能、哪个playbook、pstack、技能选择、poteto-help、怎么用pstack
- **poteto-mode**：严谨、先复现再修、按流程、完整流程、工程流程、poteto-mode、修复验证、查修验证、修bug、修 bug、修复、加功能、实现功能、重构、排查、报错、写测试、性能优化、优化、评审、review、改代码、实现、帮我做、做个、修个 bug、修个bug、先复现、复现、做功能、写个功能、调 bug、调试、排错
- **recall**：回忆、上次干到哪、恢复上下文、recall、聊天记录
- **setup-pstack**：配置pstack、模型路由、推理预算、setup-pstack、配置模型、pstack配置
- **sharpen**：改深点、别扩大范围、需求改深、sharpen、重写提示词、深化任务
- **show-me-your-work**：决策日志、长任务、无人值守、show-me-your-work、记录决策、复核
- **teach**：教我、真搞懂、讲解、teach、讲清楚、科普
- **technical-writing**：文档、README、RFC、PR描述、技术写作、technical-writing、写文档、审文档
- **unslop**：AI味、模板表达、润色、自然点、unslop、套话、去AI
- **why**：为什么、当初怎么选、设计取舍、复盘、why、为什么这么设计、回归

## 冷技能（read ../<name>/SKILL.md）

- **architect**：架构、架构设计、设计结构、类型签名、模块结构、模块划分、architect、先设计再写、数据结构设计
- **arena**：多方案、候选方案、对比方案、bakeoff、arena、择优、并行候选、PK、方案对比
- **automate-me**：自动化、把我变成技能、偏好写成技能、工作风格、automate me、automate-me、个性化模式、我的习惯
- **blast-radius**：影响范围、波及、会坏什么、副作用、blast-radius、blast radius、回归风险、改动影响、影响、会影响、影响哪些、会坏
- **correct**：重复犯错、老是犯、同样的错误、纠正、correct、防止再犯、反复出现
- **create-formal-verification-skill**：形式化验证、formal verification、TLA、Lean、证明、不变量、create-formal-verification-skill
- **create-verification-skill**：验证技能、验收脚本、端到端验证、真实应用、create-verification-skill、验证脚本、驱动应用
- **figure-it-out**：大迁移、复杂任务、多阶段、figure-it-out、没合适playbook、设计流程、完整方案
- **interrogate**：对抗审查、挑刺、质疑、压力测试、盲点、interrogate、多模型审查、审diff
- **ketchup-video**：视频汇报、字幕视频、进度视频、ketchup-video、幻灯片视频
- **maintain-formal-verification-skill**：维护形式化验证、形式化验证同步、模型和代码不一致、maintain-formal-verification-skill、验证漂移
- **maintain-verification-skill**：维护验证技能、验证技能过期、更新验证脚本、maintain-verification-skill、功能地图、验证维护
- **make-bot-ui**：机器人界面、webhook、唤醒机器人、make-bot-ui、自定义UI、bot UI、按钮页面
- **no-comments**：注释审查、注释清理、no-comments、审注释、多余注释、注释病
- **principle-attack-the-premise**：前提错误、前提、假设不成立、换前提、attack the premise、多次失败、根因前提
- **principle-boundary-discipline**：边界、校验、输入验证、错误处理、适配器、boundary、系统边界、参数校验
- **principle-build-the-lever**：造工具、杠杆、批量、自动化脚本、build the lever、重复劳动、工具化
- **principle-encode-lessons-in-structure**：重复指令、写进结构、encode lessons、把规则写进代码、固化经验、重复提醒
- **principle-exhaust-the-design-space**：设计空间、交互设计、备选方案、穷举设计、exhaust the design space、设计方案、探索方案
- **principle-experience-first**：体验优先、用户体验、先跑起来、experience first、实际体验、使用感受
- **principle-explain-the-number**：解释数字、数字来源、数据可信、explain the number、指标口径、统计口径、数字怎么来
- **principle-fix-root-causes**：根因、治本、根本原因、fix root causes、别打补丁、根因修复、临时补丁
- **principle-foundational-thinking**：基础设计、核心类型、数据模型、foundational、地基、前置思考、foundational thinking
- **principle-guard-the-context-window**：上下文、context window、上下文窗口、长上下文、context 管理、节省上下文、context
- **principle-laziness-protocol**：重构、删代码、简化、抽象、laziness、少写代码、减少抽象、精简
- **principle-make-operations-idempotent**：幂等、idempotent、重试、崩溃恢复、重复执行、重启、幂等性
- **principle-migrate-callers-then-delete-legacy-apis**：迁移调用方、删除旧API、旧接口、legacy API、兼容层、migrate callers、旧API
- **principle-minimize-reader-load**：可读性、阅读负担、minimize reader load、难追踪、代码可读、隐藏状态、阅读成本
- **principle-model-the-domain**：领域模型、状态逻辑、业务模型、model the domain、领域建模、状态机逻辑、数据形状
- **principle-never-block-on-the-human**：别等人、不要问、可逆操作、never block on the human、自主推进、不阻塞、自己决定
- **principle-outcome-oriented-execution**：结果导向、迁移、重写、目标架构、outcome oriented、收敛、分阶段
- **principle-prove-it-works**：证明有效、验证结果、真的能跑、prove it works、实测、拿证据、验收
- **principle-redesign-from-first-principles**：第一性原理、重新设计、新需求、redesign、从头设计、重新思考
- **principle-separate-before-serializing-shared-state**：并发、共享状态、序列化、竞争、shared state、并发写、先分离
- **principle-sequence-verifiable-units**：可验证单元、小步提交、拆步、分阶段提交、sequence verifiable units、小步、PR拆分
- **principle-subtract-before-you-add**：先删后加、减法、删死代码、subtract before you add、删冗余、精简代码、先删
- **principle-test-behavior-not-implementation**：测试行为、测行为不测实现、test behavior、行为测试、测试实现、断言行为
- **principle-type-system-discipline**：类型系统、类型设计、类型约束、type system、静态类型、让非法状态不可表示、类型安全
- **pstack-reframe**：专业术语、换个说法、重写描述、术语、reframe、pstack-reframe、行业黑话、更准确的说法
- **reflect**：复盘沉淀、把经验写进技能、reflect、反思、改进技能、从对话学习
- **statechart**：状态机、状态图、TLA+、TLC、statechart、形式化建模、mermaid状态图
- **swarm**：并行、拆分任务、并行处理、swarm、多worker、并行覆盖、fan out
- **tdd**：TDD、测试驱动、失败测试、回归测试、先写测试、tdd
- **typescript-best-practices**：TypeScript、TS、类型、tsx、typescript-best-practices、TypeScript最佳实践
