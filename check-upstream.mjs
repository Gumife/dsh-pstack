import { checkUpstream } from "./lib/upstream-check.mjs";
try {
  const result = await checkUpstream();
  console.log(JSON.stringify(result, null, 1));
  process.exitCode = result.status === "CHANGED" ? 1 : 0;
} catch (e) {
  console.error("CHECK_FAILED: " + e.message);
  process.exitCode = 2;
}
