import fs from "node:fs";
import path from "node:path";
import { buildSkillIndex } from "./lib/skill-index.mjs";
import { buildTriggerTable } from "./lib/skill-triggers.mjs";

const root = path.join(import.meta.dirname, "skills");
const indexFile = path.join(root, "poteto-help", "INDEX.md");
const triggersFile = path.join(root, "poteto-help", "TRIGGERS.md");
fs.writeFileSync(indexFile, buildSkillIndex(root), "utf8");
fs.writeFileSync(triggersFile, buildTriggerTable(root), "utf8");
console.log("wrote " + indexFile);
console.log("wrote " + triggersFile);
