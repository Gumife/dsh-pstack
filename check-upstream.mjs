import fs from "node:fs";
import path from "node:path";
const root = import.meta.dirname;
const base = JSON.parse(fs.readFileSync(path.join(root, "upstream.json"), "utf8"));
const localDirs = fs.readdirSync(path.join(root, "skills"), { withFileTypes: true })
  .filter(e => e.isDirectory()).map(e => base.renameMap?.[e.name] || e.name).sort();
const api = "https://api.github.com";
async function json(url) {
  const r = await fetch(url, { headers: { "User-Agent": "dsh-pstack-upstream-check", "Accept": "application/vnd.github+json" } });
  if (!r.ok) throw new Error(r.status + " " + url);
  return r.json();
}
try {
  const tree = await json(api + "/repos/" + base.upstreamRepo + "/git/trees/main?recursive=1");
  const node = tree.tree.find(x => x.path === base.upstreamPath);
  const upDirs = tree.tree
    .filter(x => x.path.startsWith(base.upstreamPath + "/") && x.type === "tree" && x.path.split("/").length === 3)
    .map(x => x.path.split("/")[2]).sort();
  const upPlaybooks = tree.tree.filter(x => /^pstack\/skills\/poteto-mode\/playbooks\/[^/]+\.md$/.test(x.path)).length;
  const plugin = await json("https://raw.githubusercontent.com/cursor/plugins/main/pstack/plugin.json");
  const tags = await json(api + "/repos/Minus77/dsh-pstack/tags?per_page=5");
  const added = upDirs.filter(x => !localDirs.includes(x));
  const removed = localDirs.filter(x => !upDirs.includes(x));
  const treeChanged = node?.sha !== base.skillsTreeSha;
  const versionChanged = plugin.version !== base.upstreamVersion;
  const adaptTagChanged = !!tags[0]?.name && tags[0].name !== base.adaptedFrom.split("@")[1];
  const changed = treeChanged || added.length > 0 || removed.length > 0 || versionChanged || adaptTagChanged;
  console.log(JSON.stringify({
    status: changed ? "CHANGED" : "UP_TO_DATE",
    baseline: { version: base.upstreamVersion, treeSha: base.skillsTreeSha, adaptedFrom: base.adaptedFrom, lastSynced: base.lastSynced },
    upstream: { version: plugin.version, treeSha: node?.sha, skillCount: upDirs.length, playbooks: upPlaybooks, latestAdaptTag: tags[0]?.name },
    diff: { treeChanged, versionChanged, adaptTagChanged, added, removed },
    note: changed ? "上游有变化；本脚本只读，不会修改任何文件。按 README 的跟进上游步骤人工确认后再重建。" : "与基线一致。"
  }, null, 1));
  process.exitCode = changed ? 1 : 0;
} catch (e) {
  console.error("CHECK_FAILED: " + e.message);
  process.exitCode = 2;
}