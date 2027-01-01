import fs from "node:fs";
import path from "node:path";

function parseDescription(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return "";
  const lines = m[1].split(/\r?\n/);
  const i = lines.findIndex(l => /^description:/.test(l));
  if (i < 0) return "";
  const rest = lines[i].replace(/^description:\s*/, "").trim();
  let value;
  if (/^[>|][+-]?$/.test(rest)) {
    const parts = [];
    for (let j = i + 1; j < lines.length; j++) {
      if (/^\s+/.test(lines[j])) parts.push(lines[j].trim());
      else break;
    }
    value = rest.startsWith("|") ? parts.join("\n") : parts.join(" ");
  } else {
    value = rest;
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      const q = value[0];
      value = value.slice(1, -1);
      value = q === '"' ? value.replace(/\\"/g, '"').replace(/\\\\/g, "\\") : value.replace(/''/g, "'");
    }
  }
  return value.replace(/\s+/g, " ").trim();
}

export function readSkillMeta(skillsRoot) {
  const rows = [];
  for (const entry of fs.readdirSync(skillsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const file = path.join(skillsRoot, entry.name, "SKILL.md");
    if (!fs.existsSync(file)) continue;
    const text = fs.readFileSync(file, "utf8");
    const fm = (text.match(/^---\r?\n([\s\S]*?)\r?\n---/) || [, ""])[1];
    const name = (fm.match(/^name:\s*(.+)$/m) || [, entry.name])[1].trim().replace(/^["']|["']$/g, "");
    const cold = /^disable-model-invocation:\s*true/m.test(fm);
    rows.push({ dir: entry.name, name, cold, description: parseDescription(text) });
  }
  return rows.sort((a, b) => a.name.localeCompare(b.name));
}

export function buildSkillIndex(skillsRoot) {
  const rows = readSkillMeta(skillsRoot);
  const hot = rows.filter(r => !r.cold);
  const cold = rows.filter(r => r.cold);
  const out = [];
  out.push("# pstack skill index");
  out.push("");
  out.push("本文件由 `node build-index.mjs` 自动生成，勿手改。共 " + rows.length + " 个技能：" + hot.length + " 个热技能（模型可用 `skill` 工具直接加载），" + cold.length + " 个冷技能（模型用 `read` 读取对应文件，路径相对本文件所在的 `poteto-help` 目录）。");
  out.push("");
  out.push("选择规则：先按任务匹配描述，只加载最匹配的 1-2 个技能；不要批量读取全部技能。热技能用 `skill` 工具按名字加载；冷技能用 `read` 读取 `../<name>/SKILL.md`。");
  out.push("");
  out.push("## 热技能（skill 工具）");
  out.push("");
  for (const r of hot) out.push("- **" + r.name + "** — " + r.description);
  out.push("");
  out.push("## 冷技能（read ../<name>/SKILL.md）");
  out.push("");
  for (const r of cold) out.push("- **" + r.name + "** — " + r.description);
  out.push("");
  return out.join("\n");
}
