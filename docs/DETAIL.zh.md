# pstack 技能包

把 pstack 的方法论搬进 DeepSeek Harness：60 个技能、22 个 playbook、24 条原则，全部收在插件自己的 `skills/` 目录里，不写 `~/.dsh/skills`。

## 怎么开始

1. **配置模型路由（首次使用前）**：输入 `/setup-pstack`，按预算把各角色映射到模型路由，写入 `~/.agents/pstack-models.md`。没配时所有角色继承当前会话模型。
2. **主力入口：`/poteto-mode <任务>`**。它会按任务自动挑一个 playbook（22 个：修 bug、重构、调查、写特性、性能、评估、开 PR、看 PR、多阶段计划、原型、自动化运行……），再按步骤加载需要的技能和原则；提示词只写**目标和怎样算完成**，不要自己列技能顺序。
3. **不确定用哪个技能**：直接说需求，模型会调用 `pstack_skill_search`，按中文/英文触发词返回命中的 1–5 个候选（名称、热/冷、说明、路径），再只加载选中的 1–2 个。工具不可用时回退读 `poteto-help` 下的 `TRIGGERS.md`，最后才读 `INDEX.md`。
4. **简单任务直接点名**：热技能输入 `/名字` 或让模型按描述自动调用；冷技能输入 `/名字`（或由 `/poteto-mode` 按需用 `read` 读取）。

## 16 个热技能（模型每轮可见，可直接调用）

| 想要 | 输入 |
|---|---|
| 严谨地查、修、验证，按流程走 | `/poteto-mode` |
| 不知道用哪个 pstack 技能 | `/poteto-help` |
| 配置 pstack 模型与推理预算 | `/setup-pstack` |
| 这段代码怎么跑、为什么这么设计、教懂我 | `/how`、`/why`、`/teach` |
| 对齐需求、追进度、回忆上下文 | `/in-your-own-words`、`/ketchup`、`/recall` |
| 润色去 AI 味、写文档、说人话 | `/unslop`、`/technical-writing`、`/bro` |
| 把任务改深、长任务留决策日志、性能数字审可信 | `/sharpen`、`/show-me-your-work`、`/benchmark-checklist` |
| 别写散文约束，转成代码与检查 | `/no-prose` |

其余 44 个冷技能（`/architect`、`/pstack-reframe`、`/swarm`、`/arena`、`/interrogate`、`/blast-radius`、`/tdd` 等）不占常驻上下文，用 `/名字` 调用，或由流程按需带出。

## 这个详情页里的设置

- **检测 pstack 上游更新**：只读比对 `cursor/plugins/pstack` 与 `Minus77/dsh-pstack` 的当前状态，不修改任何文件；本机加速器拦截 GitHub 证书时会自动改用 `gh api`。
- **技能调用统计**：记录每次 DSH 加载技能（模型用 `skill` 工具或用户输入 `/名字`），显示累计次数、各技能次数和最近调用；数据在 `~/.dsh/pstack-skill-stats.jsonl`，命令行用 `node stats.mjs` 查看。

## 边界与数据

- 技能是写给模型的**指令**，不是强制引擎，模型可能不照做；把“复杂任务先走 `/poteto-mode`”写进项目 `AGENTS.md` 更稳。
- 统计只算 DSH skill 加载，不含 `poteto-mode` 内部用 `read` 直接读取的冷技能文件，也不区分模型调用与用户 `/名字`。
- 插件除上游检测（按钮/CLI/GitHub Actions）外不联网，不改 `~/.dsh/skills`；停用或卸载后不残留技能文件。
- 部分上游步骤在 DSH 里会跳过并输出 `Skipped in DSH: ...`（无具名 agent preset、无 slop 工具、无应用驱动工具）。
