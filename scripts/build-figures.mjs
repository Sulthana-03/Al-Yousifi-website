// Turns each Hairline figure in figures-src/ into a module React can import.
import { readFileSync, writeFileSync } from "node:fs";

for (const name of ["racking", "shelving", "cantilever", "bins"]) {
  const source = readFileSync(new URL(`../figures-src/${name}.js`, import.meta.url), "utf8");
  const moduleText = source.replace(/^hairline\(\{/m, "const figure = ({");
  if (moduleText === source) throw new Error(`${name}: no hairline({ ... }) call found`);
  writeFileSync(
    new URL(`../components/figures/${name}.js`, import.meta.url),
    `// Generated from figures-src/${name}.js by scripts/build-figures.mjs. Edit the source.\nimport HL from "./kernel";\n\n${moduleText.trimEnd()}\n\nexport default figure;\n`,
  );
}
