# dsh-pstack

pstack 的 DeepSeek Harness（DSH）独立插件版：60 个技能、22 个 playbook、24 条原则全部收在一个 bundle 的 `skills/` 里，不散落到 `~/.dsh/skills`。

## 来源

- 方法论与技能原文：[cursor/plugins/tree/main/pstack](https://github.com/cursor/plugins/tree/main/pstack)，作者 Lauren Tan（poteto），MIT。
- DSH 调用层底稿：[Minus77/dsh-pstack](https://github.com/Minus77/dsh-pstack) v0.4.0，MIT（见 `LICENSE`、`NOTICE`）。
- 本仓库在其基础上剥离插件专属工具与 agent preset、调整冷热目录、重写热路径触发描述，由 DSH `0.4.0-rc.2` 实测加载。非官方移植，未获上游背书。

## 设计

- **16 个模型可调用技能**（无 `disable-model-invocation`）：`poteto-mode`、`setup-pstack`、`poteto-help`、`how`、`why`、`teach`、`in-your-own-words`、`recall`、`ketchup`、`unslop`、`technical-writing`、`bro`、`no-prose`、`show-me-your-work`、`benchmark-checklist`、`sharpen`。描述按「用户会怎么说 → 做什么」写，不堆 MUST。
- **44 个用户专用技能**（保留 `disable-model-invocation: true`）：不占常驻上下文；`poteto-mode` 按 playbook 步骤用 `read ../<name>/SKILL.md` 按需加载，24 条原则只读取当前点名的。
- 子代理走 DSH 自带 `subagent`，不依赖 `pstack_agent` / agent preset / 执行视图 tab。`reframe` 改名为 `pstack-reframe`，避免与本机同名技能冲突。

## 安装

使用 DSH 自带的插件安装入口（**设置 → 插件 → + 添加插件**，支持 npm 包、Git 仓库和本地目录）：

- **Git 仓库**：填本仓库地址 `https://github.com/Gumife/dsh-pstack`（若管理器要求 spec 格式，填 `github:Gumife/dsh-pstack`）。
- **本地目录**：先 `git clone` 本仓库，再选「本地目录」指向仓库根目录。

安装后在插件列表中找到 `dsh-pstack` 并确认已启用；按提示刷新或重启 Harness。

> 不要手写 profile 的 `package.json` 或手动建 `node_modules` 软链：插件管理器会自动完成依赖登记、`dsh.profile.bundles` 和链接。只加 `bundles` 而漏掉 `dependencies` 里的 `link:` 条目，会导致 `installed: false`、插件列表里看不到本插件。

启动：`/poteto-mode <任务>`，或 `/setup-pstack` 先配置模型路由。详细调用映射见 `docs/harness/dsh.md`。

## 验证与卸载

`node verify.mjs` 检查 60 个技能目录、16 热 / 44 冷、frontmatter、相对引用与旧专名残留。

卸载：在 DSH 插件列表里移除/停用 `dsh-pstack`；由于使用隔离 skill provider，不会在 `~/.dsh/skills` 留下文件。
