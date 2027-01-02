import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readSkillMeta } from "./skill-index.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let triggersCache = { mtimeMs: 0, data: null };
export function loadTriggers() {
  const file = path.join(root, "skill-triggers.json");
  const mtimeMs = fs.statSync(file).mtimeMs;
  if (!triggersCache.data || triggersCache.mtimeMs !== mtimeMs) {
    triggersCache = { mtimeMs, data: JSON.parse(fs.readFileSync(file, "utf8")) };
  }
  return triggersCache.data;
}
export const TRIGGERS = loadTriggers();

export function triggerList(name) {
  const t = loadTriggers()[name];
  return Array.isArray(t) ? t : [];
}

function isAscii(s) { return /^[\x00-\x7F]+$/.test(s); }
function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
function matchKeyword(query, compact, kw) {
  const k = String(kw).toLowerCase();
  if (!k) return false;
  if (isAscii(k)) {
    return new RegExp("(^|[^a-z0-9])" + escapeRe(k) + "($|[^a-z0-9])", "i").test(query);
  }
  return query.includes(k) || compact.includes(k.replace(/\s+/g, ""));
}

export function searchSkills(query, { maxResults = 5, skillsRoot = path.join(root, "skills") } = {}) {
  const q = String(query ?? "").toLowerCase().trim();
  const compact = q.replace(/[\s,，。.;；:：!！?？、\"'“”‘’()（）\[\]【】]/g, "");
  const rows = readSkillMeta(skillsRoot);
  const triggers = loadTriggers();
  const n = Number(maxResults);
  const limit = Math.max(1, Math.min(10, Number.isFinite(n) ? Math.trunc(n) : 5));
  const matches = [];
  if (q) {
    for (const row of rows) {
      const matched = [];
      let score = 0;
      for (const kw of (Array.isArray(triggers[row.name]) ? triggers[row.name] : [])) {
        if (matchKeyword(q, compact, kw)) {
          matched.push(kw);
          score += Math.max(2, String(kw).length) + (isAscii(kw) ? 1 : 0);
        }
      }
      const lowerName = row.name.toLowerCase();
      if (q.includes(lowerName) || compact.includes(lowerName)) {
        matched.push(row.name);
        score += lowerName.length + 3;
      }
      if (score > 0) matches.push({ row, matched, score });
    }
  }
  matches.sort((a, b) => b.score - a.score || (a.row.cold === b.row.cold ? a.row.name.localeCompare(b.row.name) : (a.row.cold ? 1 : -1)));
  const top = matches.slice(0, limit);
  const lines = [];
  lines.push("pstack_skill_search query: " + (query ?? ""));
  if (!top.length) {
    lines.push("没有命中触发词。可以读 poteto-help 同目录的 TRIGGERS.md（轻量触发词表）或 INDEX.md（完整索引）自行判断，或请用户用 /<技能名> 显式调用。");
  } else {
    lines.push("命中 " + matches.length + " 个，显示前 " + top.length + " 个候选。只加载选中的 1-2 个技能：热技能用 skill 工具，冷技能用 read 读取 path。");
    for (const m of top) {
      lines.push("");
      lines.push("- " + m.row.name + "（" + (m.row.cold ? "冷，read path" : "热，skill 工具") + "）");
      lines.push("  命中触发词：" + m.matched.join("、"));
      lines.push("  说明：" + m.row.description.slice(0, 240));
      lines.push("  path：" + path.join(skillsRoot, m.row.dir, "SKILL.md").replace(/\\/g, "/"));
    }
  }
  return { text: lines.join("\n"), total: matches.length, matches: top.map(m => ({ name: m.row.name, cold: m.row.cold, matched: m.matched, score: m.score })) };
}

export function buildTriggerTable(skillsRoot = path.join(root, "skills"), triggers = TRIGGERS) {
  const rows = readSkillMeta(skillsRoot);
  const hot = rows.filter(r => !r.cold);
  const cold = rows.filter(r => r.cold);
  const out = [];
  out.push("# pstack trigger words");
  out.push("");
  out.push("本文件由 `node build-index.mjs` 自动生成，勿手改。按技能列出触发词，供 `poteto-help` 在检索工具不可用时兜底匹配；完整说明见 INDEX.md。");
  out.push("");
  out.push("## 热技能（skill 工具）");
  out.push("");
  for (const r of hot) out.push("- **" + r.name + "**：" + ((triggers[r.name] || []).join("、") || "（无）"));
  out.push("");
  out.push("## 冷技能（read ../<name>/SKILL.md）");
  out.push("");
  for (const r of cold) out.push("- **" + r.name + "**：" + ((triggers[r.name] || []).join("、") || "（无）"));
  out.push("");
  return out.join("\n");
}
