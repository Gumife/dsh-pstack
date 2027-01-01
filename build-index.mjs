import fs from "node:fs";
import path from "node:path";
import { buildSkillIndex } from "./lib/skill-index.mjs";

const root = path.join(import.meta.dirname, "skills");
const outFile = path.join(root, "poteto-help", "INDEX.md");
fs.writeFileSync(outFile, buildSkillIndex(root), "utf8");
console.log("wrote " + outFile);
