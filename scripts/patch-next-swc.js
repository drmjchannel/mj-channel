const fs = require("fs");
const path = require("path");

const roots = [
  path.join(process.cwd(), "node_modules", "next", "dist", "build", "swc", "index.js"),
  path.join(process.cwd(), "node_modules", "next", "dist", "esm", "build", "swc", "index.js")
];

const replacements = [
  [
    "const shouldLoadWasmFallbackFirst = !disableWasmFallback && unsupportedPlatform && useWasmBinary || isWebContainer;",
    "const shouldLoadWasmFallbackFirst = !disableWasmFallback && useWasmBinary || isWebContainer;"
  ],
  ["async function loadBindings(useWasmBinary = false)", "async function loadBindings(useWasmBinary = true)"],
  ["export async function loadBindings(useWasmBinary = false)", "export async function loadBindings(useWasmBinary = true)"],
  [
    "let bindings = await import((0, _url.pathToFileURL)(pkgPath).toString());",
    "let bindings = await import(importPath ? (0, _url.pathToFileURL)(pkgPath).toString() : pkgPath);"
  ],
  [
    "let bindings = await import(pathToFileURL(pkgPath).toString());",
    "let bindings = await import(importPath ? pathToFileURL(pkgPath).toString() : pkgPath);"
  ]
];

let patched = 0;

for (const file of roots) {
  if (!fs.existsSync(file)) {
    continue;
  }

  let source = fs.readFileSync(file, "utf8");
  let nextSource = source;

  for (const [from, to] of replacements) {
    nextSource = nextSource.replace(from, to);
  }

  if (nextSource !== source) {
    fs.writeFileSync(file, nextSource);
    patched += 1;
  }
}

if (patched > 0) {
  console.log(`Patched Next SWC loader for local wasm fallback (${patched} file${patched === 1 ? "" : "s"}).`);
}
