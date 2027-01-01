import { readSkillStats, statsFilePath } from "./lib/skill-stats.mjs";

const data = readSkillStats();
console.log("统计文件: " + statsFilePath());
if (data.total === 0) {
  console.log("暂无技能调用记录。");
} else {
  console.log("累计 " + data.total + " 次 · 最近 " + (data.updatedAt || "-"));
  for (const s of data.skills) console.log(String(s.count).padStart(4) + "  " + s.name + "  (最近 " + (s.lastUsed || "-") + ")");
}
