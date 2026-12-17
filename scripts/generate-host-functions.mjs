// Regenerate the reference from the pinned env.json file:
// node scripts/generate-host-functions.mjs /path/to/env.json
// Add --check after the input path to verify without writing.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

function renderHostFunctions(json) {
  const { modules } = JSON.parse(json);
  const lines = [
    "---",
    "title: Soroban host function interface",
    "description: Wasm import names, signatures, and protocol gates for the Soroban host environment.",
    "---",
    "",
    "This generated reference describes the low-level Wasm import interface for SDK and tooling authors. It is a source snapshot, not a list of functions enabled on a live network. Normal contract code should use the supported SDK rather than importing these functions directly.",
    "",
    "Source: [Soroban environment definition](https://github.com/stellar/rs-soroban-env/blob/112b5847f481773021267c94f099490ecb10df28/soroban-env-common/env.json). The short names below are the Wasm import module and field, not Rust function names. When no protocol bounds are shown, the source declares neither a minimum nor maximum protocol; check the host version and build configuration, especially for test imports.",
    "",
  ];
  const code = (value) => {
    if (typeof value !== "string" || !/^[a-zA-Z0-9_]+$/.test(value)) {
      throw new Error("Unexpected import name or type in env.json: " + value);
    }
    return "`" + value + "`";
  };
  const imports = new Set();
  for (const module of modules) {
    lines.push("## " + module.name, "", "Wasm import module: " + code(module.export) + ".", "");
    for (const fn of module.functions) {
      const key = module.export + ":" + fn.export;
      if (imports.has(key)) throw new Error("Duplicate Wasm import: " + key);
      imports.add(key);
      const args = fn.args.map((arg) => code(arg.name) + ": " + code(arg.type)).join(", ") || "None";
      const min = fn.min_supported_protocol;
      const max = fn.max_supported_protocol;
      const bounds = [min == null ? "" : "min " + min, max == null ? "" : "max " + max]
        .filter(Boolean).join(", ") || "—";
      lines.push("- " + code(fn.export) + ": " + code(fn.name) + " (" + args + ") → " + code(fn.return)
        + (bounds === "—" ? "" : " (protocol " + bounds + ")"));
    }
    lines.push("");
  }
  return lines.join("\n");
}

const [input, mode] = process.argv.slice(2);
if (!input || (mode && mode !== "--check")) {
  throw new Error("Usage: node scripts/generate-host-functions.mjs env.json [--check]");
}
const bytes = readFileSync(input);
const hash = createHash("sha1").update("blob " + bytes.length + "\0").update(bytes).digest("hex");
if (hash !== "cde9ef90dfe5a563dc3bfeab6136825396088417") throw new Error("Input is not the pinned Soroban env.json blob.");
const result = renderHostFunctions(bytes.toString("utf8"));
const output = new URL("../docs/learn/fundamentals/contract-development/host-functions.mdx", import.meta.url);
if (mode === "--check") {
  if (readFileSync(output, "utf8") !== result) throw new Error("Host function reference is stale.");
} else {
  writeFileSync(output, result);
}
