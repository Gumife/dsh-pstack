import { checkUpstream } from "./lib/upstream-check.mjs";
try {
  console.log(JSON.stringify(await checkUpstream(), null, 1));
  process.exitCode = 0;
} catch (e) {
  console.error("CHECK_FAILED: " + e.message);
  process.exitCode = 2;
}
