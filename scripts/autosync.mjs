#!/usr/bin/env node
/**
 * Watches the project and commits + pushes to GitHub a few seconds after you
 * stop editing. Run with `npm run autosync` and leave it open while you work.
 */
import { execSync } from "node:child_process";
import { watch } from "node:fs";

const QUIET_MS = 15_000;
const IGNORE = /(^|[\\/])(\.git|node_modules|\.next|out)([\\/]|$)/;
let timer;

const sh = (cmd) => execSync(cmd, { stdio: "pipe", encoding: "utf8" }).trim();

function sync() {
  try {
    const status = sh("git status --porcelain");
    if (!status) return;
    const files = status.split("\n").map((l) => l.slice(3));
    const summary = files.slice(0, 6).join(", ") + (files.length > 6 ? ` (+${files.length - 6} more)` : "");
    sh("git add -A");
    execSync(`git commit -m "Update: ${summary.replace(/"/g, "'")}" -m "Auto-committed by scripts/autosync.mjs."`, { stdio: "pipe" });
    sh(`git push origin ${sh("git rev-parse --abbrev-ref HEAD")}`);
    console.log(`[autosync] pushed ${files.length} file(s) at ${new Date().toLocaleTimeString()}`);
  } catch (e) {
    console.error("[autosync] failed:", e.stderr?.toString() || e.message);
  }
}

watch(".", { recursive: true }, (_event, file) => {
  if (!file || IGNORE.test(file)) return;
  clearTimeout(timer);
  timer = setTimeout(sync, QUIET_MS);
});

console.log(`[autosync] watching for changes — pushing ${QUIET_MS / 1000}s after the last edit. Ctrl+C to stop.`);
