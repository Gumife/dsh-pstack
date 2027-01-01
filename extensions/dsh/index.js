/**
 * Isolated skill provider for this pstack bundle, with load counting,
 * plus upstream-check and skill-stats HTTP bridges.
 */
import { fileURLToPath } from "node:url";
import { FileSystemSkillProvider } from "@deepseek-ai/dsh-skill-filesystem";
import { defineTool } from "@deepseek-ai/dsh-tools";
import { checkUpstream } from "../../lib/upstream-check.mjs";
import { recordSkillLoad, readSkillStats } from "../../lib/skill-stats.mjs";
import { searchSkills } from "../../lib/skill-triggers.mjs";

const skillsRoot = fileURLToPath(new URL("../../skills/", import.meta.url));

export const name = "dsh-pstack-skills";
export const inject = ["skills"];

export function apply(ctx) {
  let provider;
  ctx.skills.registerProvider((control) => {
    provider = new FileSystemSkillProvider(ctx, control, {
      providerName: "dsh-pstack-skills",
      includeDefaultRoots: false,
      bundledSkillDir: skillsRoot,
      watch: false,
    });
    return {
      name: provider.name,
      list: (options) => provider.list(options),
      get: async (candidate, options) => {
        const definition = await provider.get(candidate, options);
        if (definition) recordSkillLoad(definition.name ?? candidate?.name, options);
        return definition;
      },
    };
  });
  ctx.effect(function* () {
    yield async () => { if (provider) await provider.dispose(); };
  }, "dsh-pstack: skill provider");

  ctx.inject(["tools"], (sctx) => {
    const tool = defineTool({
      name: "pstack_skill_search",
      host: "independent",
      description: "在 pstack 的 60 个技能里按用户需求检索触发词，只返回匹配的候选技能（名称、热/冷、说明、命中触发词、SKILL.md 路径）。不确定该用哪个 pstack 技能时先调用本工具；再加载选中的技能：热技能用 skill 工具，冷技能用 read 读取 path。",
      parameters: {
        query: { type: "string", required: true, description: "用户的需求或关键词（中文/英文均可）" },
        maxResults: { type: "number", description: "返回候选数量，默认 5，最多 10" },
      },
      output: {
        schema: { type: "object", additionalProperties: false, properties: { text: { type: "string", required: true } } },
        render: (_args, value) => [{ type: "text", text: value.text }],
      },
      async execute(args) {
        const result = searchSkills(String(args?.query ?? ""), { maxResults: args?.maxResults });
        return { text: result.text };
      },
    });
    sctx.effect(() => sctx.tools.register(tool), "dsh-pstack: skill search tool");
  });

  ctx.inject(["webServer"], (sctx) => {
    let cached = null;
    let inFlight = null;
    const send = (res, code, body) => {
      res.statusCode = code;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify(body));
    };

    sctx.effect(() => sctx.get("webServer").register({
      kind: "exact",
      path: "/api/dsh-pstack-upstream-check",
      handler: async (req, res) => {
        if (req.method !== "POST" && req.method !== "GET") return send(res, 405, { status: "ERROR", message: "method not allowed" });
        if (cached && Date.now() - cached.at < 60000) return send(res, 200, cached.value);
        try {
          if (!inFlight) inFlight = checkUpstream().finally(() => { inFlight = null; });
          const value = await inFlight;
          cached = { at: Date.now(), value };
          return send(res, 200, value);
        } catch (err) {
          return send(res, 502, { status: "ERROR", message: String(err?.message || err) });
        }
      },
    }), "dsh-pstack: upstream check");

    sctx.effect(() => sctx.get("webServer").register({
      kind: "exact",
      path: "/api/dsh-pstack-skill-stats",
      handler: async (req, res) => {
        if (req.method !== "GET" && req.method !== "POST") return send(res, 405, { error: "method not allowed" });
        return send(res, 200, readSkillStats());
      },
    }), "dsh-pstack: skill stats");
  });
}
