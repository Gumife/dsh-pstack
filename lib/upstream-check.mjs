import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const BASELINE = JSON.parse(fs.readFileSync(path.join(root, "upstream.json"), "utf8"));
async function json(url) {
  const r = await fetch(url, { headers: { "User-Agent": "dsh-pstack-upstream-check", "Accept": "application/vnd.github+json" } });
  if (!r.ok) throw new Error(r.status + " " + url);
  return r.json();
}
export async function checkUpstream() {
  const localDirs = fs.readdirSync(path.join(root, "skills"), { withFileTypes: true })
    .filter(e => e.isDirectory()).map(e => BASELINE.renameMap?.[e.name] || e.name).sort();
  const tree = await json("https://api.github.com/repos/" + BASELINE.upstreamRepo + "/git/trees/main?recursive=1");
  const node = tree.tree.find(x => x.path === BASELINE.upstreamPath);
  const upDirs = tree.tree
    .filter(x => x.path.startsWith(BASELINE.upstreamPath + "/") && x.type === "tree" && x.path.split("/").length === 3)
    .map(x => x.path.split("/")[2]).sort();
  const upPlaybooks = tree.tree.filter(x => /^pstack\/skills\/poteto-mode\/playbooks\/[^/]+\.md$/.test(x.path)).length;
  const plugin = await json("https://raw.githubusercontent.com/cursor/plugins/main/pstack/plugin.json");
  const tags = await json("https://api.github.com/repos/Minus77/dsh-pstack/tags?per_page=5");
  const added = upDirs.filter(x => !localDirs.includes(x));
  const removed = localDirs.filter(x => !upDirs.includes(x));
  const treeChanged = node?.sha !== BASELINE.skillsTreeSha;
  const versionChanged = plugin.version !== BASELINE.upstreamVersion;
  const adaptTagChanged = !!tags[0]?.name && tags[0].name !== BASELINE.adaptedFrom.split("@")[1];
  const changed = treeChanged || added.length > 0 || removed.length > 0 || versionChanged || adaptTagChanged;
  return {
    status: changed ? "CHANGED" : "UP_TO_DATE",
    baseline: { version: BASELINE.upstreamVersion, treeSha: BASELINE.skillsTreeSha, adaptedFrom: BASELINE.adaptedFrom, lastSynced: BASELINE.lastSynced },
    upstream: { version: plugin.version, treeSha: node?.sha, skillCount: upDirs.length, playbooks: upPlaybooks, latestAdaptTag: tags[0]?.name },
    diff: { treeChanged, versionChanged, adaptTagChanged, added, removed },
    checkedAt: new Date().toISOString(),
    note: changed ? "上游有变化；按 README 的跟进上游步骤人工确认后再重建。" : "与基线一致。"
  };
}
