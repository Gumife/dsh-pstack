import fs from "node:fs";
import path from "node:path";
import { buildSkillIndex } from "./lib/skill-index.mjs";
import { buildTriggerTable, TRIGGERS } from "./lib/skill-triggers.mjs";
const base = import.meta.dirname;
const root = path.join(base, "skills");
const dirs = fs.readdirSync(root, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name);
const HOT = ["poteto-mode","setup-pstack","poteto-help","how","why","teach","in-your-own-words","recall","ketchup","unslop","technical-writing","bro","no-prose","show-me-your-work","benchmark-checklist","sharpen"];
const hotFound = [], coldFound = [], badFm = [], badRefs = [], residue = {};
const BAN = ["pstack_agent","agent_preset","pstack-poteto-agent","pstack-comment-sicko","~/.cursor","~/.claude","subagent_type","run_in_background","xhigh","../reframe","pstackActivity","执行视图"];
const files = [];
function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (p.endsWith(".md")) files.push(p); } }
walk(root);
for (const d of dirs) {
  const p = path.join(root, d, "SKILL.md");
  if (!fs.existsSync(p)) { badFm.push(d + ": missing SKILL.md"); continue; }
  const t = fs.readFileSync(p, "utf8");
  const fm = (t.match(/^---\n([\s\S]*?)\n---/) || [,""])[1];
  const keys = fm.split("\n").map(l => (l.match(/^([a-zA-Z-]+):/) || [])[1]).filter(Boolean);
  const allowed = new Set(["name","description","disable-model-invocation","user-invocable","whenToUse","metadata","license","version","allowed-tools"]);
  for (const k of keys) if (!allowed.has(k)) badFm.push(d + ": unknown key " + k);
  const nameMatch = fm.match(/^name:\s*(.+)$/m);
  if (!nameMatch || nameMatch[1].trim() !== d) badFm.push(d + ": name mismatch " + (nameMatch ? nameMatch[1] : "(none)"));
  if (/^disable-model-invocation:\s*true/m.test(fm)) coldFound.push(d); else hotFound.push(d);
}
for (const f of files) {
  const t = fs.readFileSync(f, "utf8");
  for (const b of BAN) { const n = t.split(b).length - 1; if (n) { residue[b] = (residue[b] || 0) + n; } }
  for (const m of t.matchAll(/\.\.\/([a-z0-9][a-z0-9_-]*)\/SKILL\.md/g)) {
    const relDir = path.relative(root, path.dirname(f)).split(path.sep)[0];
    const from = path.join(root, relDir);
    if (!fs.existsSync(path.join(from, "..", m[1], "SKILL.md"))) badRefs.push(path.relative(root, f) + " -> ../" + m[1] + "/SKILL.md");
  }
}
const hotOk = HOT.length === hotFound.length && HOT.every(h => hotFound.includes(h));
const mode = fs.readFileSync(path.join(root, "poteto-mode", "SKILL.md"), "utf8");
const indexFile = path.join(root, "poteto-help", "INDEX.md");
const indexInSync = fs.existsSync(indexFile) && fs.readFileSync(indexFile, "utf8") === buildSkillIndex(root);
const triggersFile = path.join(root, "poteto-help", "TRIGGERS.md");
const triggersInSync = fs.existsSync(triggersFile) && fs.readFileSync(triggersFile, "utf8") === buildTriggerTable(root);
const skillNames = new Set(dirs);
const missingTriggers = [...skillNames].filter(n => !Array.isArray(TRIGGERS[n]) || TRIGGERS[n].length === 0);
const extraTriggers = Object.keys(TRIGGERS).filter(n => !skillNames.has(n));
const triggersOk = missingTriggers.length === 0 && extraTriggers.length === 0;
const report = {
  skillDirs: dirs.length, mdFiles: files.length,
  hot: hotFound.sort(), hotCount: hotFound.length, hotMatchesPlan: hotOk,
  coldCount: coldFound.length,
  badFrontmatter: badFm, badRelativeRefs: badRefs, residue,
  hasOnDemandStep: /\.\.\/<name>\/SKILL\.md/.test(mode),
  indexInSync, triggersInSync, missingTriggers, extraTriggers,
  filesPresent: ["package.json","cordis.patch.yml","extensions/dsh/index.js","docs/harness/dsh.md","LICENSE","NOTICE"].map(x => [x, fs.existsSync(path.join(base, x))])
};
fs.writeFileSync(path.join(base, "verify-report.json"), JSON.stringify(report, null, 1), "utf8");
console.log(JSON.stringify(report, null, 1));
if (badFm.length || badRefs.length || Object.keys(residue).length || !hotOk || dirs.length !== 60 || !indexInSync || !triggersInSync || !triggersOk) process.exitCode = 1;