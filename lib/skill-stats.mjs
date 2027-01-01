import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export function statsFilePath() {
  return process.env.DSH_PSTACK_STATS_FILE || path.join(process.env.DSH_HOME || path.join(os.homedir(), ".dsh"), "pstack-skill-stats.jsonl");
}

export function recordSkillLoad(name, options = {}) {
  if (!name || typeof name !== "string") return;
  const file = statsFilePath();
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.appendFileSync(file, JSON.stringify({ t: new Date().toISOString(), name, cwd: options?.cwd ?? null }) + "\n", "utf8");
  } catch {
    // 统计写入失败不能影响技能加载
  }
}

export function readSkillStats() {
  const file = statsFilePath();
  let raw = "";
  try { raw = fs.readFileSync(file, "utf8"); } catch {}
  const byName = new Map();
  const recent = [];
  let total = 0;
  for (const line of raw.split("\n")) {
    if (!line.trim()) continue;
    let rec;
    try { rec = JSON.parse(line); } catch { continue; }
    if (!rec || typeof rec.name !== "string") continue;
    total++;
    const cur = byName.get(rec.name) || { name: rec.name, count: 0, lastUsed: null };
    cur.count++;
    if (typeof rec.t === "string" && (!cur.lastUsed || rec.t > cur.lastUsed)) cur.lastUsed = rec.t;
    byName.set(rec.name, cur);
    recent.push({ t: rec.t ?? null, name: rec.name });
  }
  recent.sort((a, b) => String(b.t || "").localeCompare(String(a.t || "")));
  const skills = [...byName.values()].sort((a, b) => b.count - a.count || String(b.lastUsed || "").localeCompare(String(a.lastUsed || "")));
  return { total, updatedAt: recent[0]?.t ?? null, skills, recent: recent.slice(0, 20) };
}
