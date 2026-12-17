import { execFileSync } from "node:child_process";
import { readFileSync, realpathSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const fixture = dirname(fileURLToPath(import.meta.url));

export function extract(source, includeTitled = false) {
  const lines = source.split(/\r?\n/);
  const blocks = [];
  let fence;

  for (const [index, line] of lines.entries()) {
    const match = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (!match) continue;
    const [, marker, info] = match;
    if (!fence) {
      if (marker[0] === "`" && info.includes("`")) continue;
      const [language, ...options] =
        info.trim().match(/(?:[^ \t"']|"[^"]*"|'[^']*')+/g) ?? [];
      const extension = /^(js|javascript)$/.test(language)
        ? "mjs"
        : /^(ts|typescript)$/.test(language)
          ? "mts"
          : undefined;
      fence = {
        marker,
        extension,
        start: index + 1,
        selected:
          extension &&
          !options.includes("test-skip") &&
          (options.includes("test") ||
            (includeTitled &&
              options.some((option) => option.startsWith("title=")))),
      };
    } else if (
      marker[0] === fence.marker[0] &&
      marker.length >= fence.marker.length &&
      info.trim() === ""
    ) {
      if (fence.selected) {
        blocks.push({
          extension: fence.extension,
          line: fence.start + 1,
          source: lines.slice(fence.start, index).join("\n"),
        });
      }
      fence = undefined;
    }
  }

  if (fence?.selected) {
    throw new Error("Unclosed example fence at line " + fence.start);
  }

  return blocks;
}

export function check(block) {
  const filename = join(fixture, "__docs_example__." + block.extension);
  const options = {
    noEmit: true,
    allowJs: true,
    checkJs: true,
    strict: true,
    skipLibCheck: true,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.NodeNext,
    types: [],
  };
  const host = ts.createCompilerHost(options);
  const getSourceFile = host.getSourceFile.bind(host);
  host.getSourceFile = (file, ...args) =>
    file === filename
      ? ts.createSourceFile(file, block.source, args[0], true)
      : getSourceFile(file, ...args);
  host.getCurrentDirectory = () => fixture;

  const program = ts.createProgram([filename], options, host);
  return ts.getPreEmitDiagnostics(program).map((diagnostic) => {
    const position = diagnostic.file?.getLineAndCharacterOfPosition(
      diagnostic.start ?? 0,
    );
    return {
      code: diagnostic.code,
      line: block.line + (position?.line ?? 0),
      column: 1 + (position?.character ?? 0),
      message: ts.flattenDiagnosticMessageText(diagnostic.messageText, " "),
    };
  });
}

function main() {
  const args = process.argv.slice(2);
  const includeTitled = args.includes("--include-titled");
  const changed =
    args.find((arg) => arg.startsWith("--changed=")) ??
    args.find((arg) => arg === "--changed");
  if (
    args.some(
      (arg) =>
        arg !== "--include-titled" && arg !== "--changed" && arg !== changed,
    ) ||
    changed === "--changed="
  ) {
    throw new Error(
      "Usage: check.mjs [--include-titled] [--changed=<base-ref>]",
    );
  }
  const git = (args, options) =>
    execFileSync("git", args, { encoding: "utf8", ...options });
  const paths = ["docs", "meetings", "snippets"];
  const root = git(["rev-parse", "--show-toplevel"]).trim();
  const base = changed?.split("=").slice(1).join("=") || "origin/main";
  const files = (
    changed
      ? git(
          [
            "diff",
            "--name-only",
            "-z",
            "--diff-filter=ACMRT",
            git([
              "merge-base",
              "HEAD",
              git([
                "rev-parse",
                "--verify",
                "--end-of-options",
                base + "^{commit}",
              ]).trim(),
            ]).trim(),
            "--",
            ...paths,
          ],
          { cwd: root },
        )
      : git(["ls-files", "-z", "--", ...paths], { cwd: root })
  )
    .split("\0")
    .filter((file) => /\.mdx?$/.test(file));

  let checked = 0;
  let failed = 0;
  for (const file of files) {
    let contents;
    try {
      contents = readFileSync(resolve(root, file), "utf8");
    } catch (error) {
      if (error.code === "ENOENT") continue;
      throw error;
    }
    const blocks = extract(contents, includeTitled);
    for (const block of blocks) {
      checked++;
      const diagnostics = check(block);
      if (diagnostics.length) failed++;
      for (const diagnostic of diagnostics) {
        console.error(
          file +
            ":" +
            diagnostic.line +
            ":" +
            diagnostic.column +
            " TS" +
            diagnostic.code +
            ": " +
            diagnostic.message,
        );
      }
    }
  }
  console.log(
    "Type-checked " + checked + " JS/TS examples; " + failed + " failed.",
  );
  if (failed) process.exitCode = 1;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
)
  main();
