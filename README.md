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
- **按需路由（检索工具 + 触发词表 + 完整索引兜底）**：16 个热技能描述常驻目录；模型不确定用哪个 pstack 技能时，先调用宿主工具 `pstack_skill_search(query)`，它按 `skill-triggers.json` 里的中文/英文触发词匹配，只返回命中的 top 3–5 个候选（名称、热/冷、说明、命中触发词、SKILL.md 路径），再只加载选中的 1–2 个技能：热技能用 `skill` 工具，冷技能用 `read` 读取路径。
  - 兜底顺序：工具不可用/报错/无命中 → 读 `skills/poteto-help/TRIGGERS.md`（60 行轻量触发词表，约 3 KB）→ 仍不清楚才读 `skills/poteto-help/INDEX.md`（60 条完整描述，13.6 KB）。
  - `skill-triggers.json` 是触发词源表（60 个技能全覆盖）；`node build-index.mjs` 同时生成 `TRIGGERS.md` 与 `INDEX.md`，`verify.mjs` 校验两者与技能目录同步、触发词无缺失/多余。
  - 局限：触发词匹配是关键词子串/词边界匹配，不是语义模型；同义说法未覆盖时靠兜底或用户显式 `/名字`。

## 技能调用统计

- 每次 DSH 加载技能（模型用 `skill` 工具或用户输入 `/名字`）时，Host 侧包一层 `FileSystemSkillProvider.get()`，把 `{t, name, cwd}` 追加写入 `~/.dsh/pstack-skill-stats.jsonl`（可用环境变量 `DSH_PSTACK_STATS_FILE` 覆盖路径）。
- 插件详情页「设置」标签显示「技能调用统计」：累计次数、各技能次数与最近调用时间，支持刷新。
- 命令行查看：`node stats.mjs`。
- 统计范围不含 `poteto-mode` 内部用 `read` 直接读取的冷技能文件（那是普通文件读取，不是 DSH skill 加载），也不区分模型调用与用户 `/名字`。

## 安装

使用 DSH 自带的插件安装入口（**设置 → 插件 → + 添加插件**，支持 npm 包、Git 仓库和本地目录）：

- **Git 仓库**：填本仓库地址 `https://github.com/Gumife/dsh-pstack`（若管理器要求 spec 格式，填 `github:Gumife/dsh-pstack`）。
- **本地目录**：先 `git clone` 本仓库，再选「本地目录」指向仓库根目录。

安装后在插件列表中找到 `dsh-pstack` 并确认已启用；按提示刷新或重启 Harness。

> 不要手写 profile 的 `package.json` 或手动建 `node_modules` 软链：插件管理器会自动完成依赖登记、`dsh.profile.bundles` 和链接。只加 `bundles` 而漏掉 `dependencies` 里的 `link:` 条目，会导致 `installed: false`、插件列表里看不到本插件。

启动：`/poteto-mode <任务>`，或 `/setup-pstack` 先配置模型路由。详细调用映射见 `docs/harness/dsh.md`。

## 验证与卸载

`node verify.mjs` 检查 60 个技能目录、16 热 / 44 冷、frontmatter、相对引用、旧专名残留，以及 `skills/poteto-help/INDEX.md`、`skills/poteto-help/TRIGGERS.md` 是否与技能目录同步、触发词表是否 60 个技能全覆盖且无多余条目（不一致时运行 `node build-index.mjs` 重建）。

卸载：在 DSH 插件列表里移除/停用 `dsh-pstack`；由于使用隔离 skill provider，不会在 `~/.dsh/skills` 留下文件。

## 跟进上游

本仓库是静态快照，没有自动更新机制；基线记在 `upstream.json`（上游 `pstack/skills` 目录树 SHA、版本号、DSH 化底稿 tag）。

```sh
node check-upstream.mjs
```

只读检查：联网比对上游 `cursor/plugins/pstack` 与 `Minus77/dsh-pstack` 的当前状态。退出码 `0` = 与基线一致，`1` = 上游有变化，`2` = 网络或 API 错误。脚本**不会修改任何文件**。如果本机加速器/代理拦截了 GitHub 导致 Node `fetch` 报 TLS 证书错误（如 `UNABLE_TO_VERIFY_LEAF_SIGNATURE`），会自动尝试用已登录的 `gh` CLI（`gh api`）重试；未安装或未登录 `gh` 时会在错误信息里说明。

也可以在 DSH 插件列表打开 dsh-pstack 详情页，「设置」标签下有「检测 pstack 上游更新」按钮：它调用插件内置的 `/api/dsh-pstack-upstream-check` 桥接，结果在按钮上显示，60 秒内复用缓存。仓库另配了 GitHub Actions 每周一自动检查，发现变化时开一个带 `upstream-change` 标签的 issue。

上游变化后不要直接覆盖 `skills/`：新版本可能引入 Cursor 工具名或 agent preset 引用。按以下步骤人工确认后重建：

1. 取新版上游技能树，逐文件做 DSH 化改写（工具名换成 `read` / `grep` / `bash` / `subagent`，删掉 `pstack_agent`、`agent_preset` 等插件专属引用，保留 16 热 / 44 冷与中文触发描述）；
2. 运行 `node build-index.mjs` 重建路由索引与触发词表（若技能增删，先更新 `skill-triggers.json` 使 60 个技能都有触发词），再运行 `node verify.mjs`，确认 60 目录、相对引用、残留词、索引与触发词同步全部通过；
3. 更新 `upstream.json` 的 `skillsTreeSha`、`upstreamVersion`、`adaptedFrom`、`lastSynced` 后提交。
