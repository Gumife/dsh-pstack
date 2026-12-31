/**
 * Isolated skill provider for this pstack bundle.
 * Host discovery roots, skill tool and ~/.dsh/skills are untouched.
 * includeDefaultRoots is off so only this package's skills/ tree is served.
 */
import { fileURLToPath } from "node:url";
import { apply as applyFilesystemProvider } from "@deepseek-ai/dsh-skill-filesystem";

const skillsRoot = fileURLToPath(new URL("../../skills/", import.meta.url));

export const name = "dsh-pstack-skills";
export const inject = ["skills"];

export function apply(ctx) {
  applyFilesystemProvider(ctx, {
    providerName: "dsh-pstack-skills",
    includeDefaultRoots: false,
    bundledSkillDir: skillsRoot,
    watch: false,
  });
}
