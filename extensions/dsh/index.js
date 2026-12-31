/**
 * Isolated skill provider for this pstack bundle, plus an upstream-check HTTP bridge.
 * Host discovery roots, skill tool and ~/.dsh/skills are untouched.
 */
import { fileURLToPath } from "node:url";
import { apply as applyFilesystemProvider } from "@deepseek-ai/dsh-skill-filesystem";
import { checkUpstream } from "../../lib/upstream-check.mjs";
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
  ctx.inject(["webServer"], (sctx) => {
    let cached = null;
    let inFlight = null;
    sctx.effect(() => sctx.get("webServer").register({
      kind: "exact",
      path: "/api/dsh-pstack-upstream-check",
      handler: async (req, res) => {
        const send = (code, body) => {
          res.statusCode = code;
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify(body));
        };
        if (req.method !== "POST" && req.method !== "GET") return send(405, { status: "ERROR", message: "method not allowed" });
        if (cached && Date.now() - cached.at < 60000) return send(200, cached.value);
        try {
          if (!inFlight) inFlight = checkUpstream().finally(() => { inFlight = null; });
          const value = await inFlight;
          cached = { at: Date.now(), value };
          return send(200, value);
        } catch (err) {
          return send(502, { status: "ERROR", message: String(err?.message || err) });
        }
      },
    }), "dsh-pstack: upstream check");
  });
}
