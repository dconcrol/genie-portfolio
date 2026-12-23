// Static export writes segment prefetch payloads as nested folders
// (out/chapter/x/__next.chapter/$d$slug/__PAGE__.txt), while the client router
// requests a flat, dot-joined name (__next.chapter.$d$slug.__PAGE__.txt).
// Copy each nested payload to its flat name so prefetches resolve on static hosts.
import { copyFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const out = new URL("../out/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
let copied = 0;

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const f of files(p)) {
        const flat = join(dir, `${name}.${relative(p, f).split(sep).join(".")}`);
        if (!existsSync(flat)) {
          copyFileSync(f, flat);
          copied++;
        }
      }
    } else {
      walk(p);
    }
  }
}

if (existsSync(out)) walk(out);
console.log(`flatten-prefetch: wrote ${copied} file(s)`);
