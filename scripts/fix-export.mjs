// Next.js on Windows saves page-loading data in nested folders (__next.a/b.txt), but the
// browser asks for one flat name (__next.a.b.txt). This renames them after each build.
import { readdirSync, renameSync, rmSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const files = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });

function fix(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const file of files(path)) renameSync(file, join(dir, relative(dir, file).split(sep).join(".")));
      rmSync(path, { recursive: true });
    } else fix(path);
  }
}

fix("out");
