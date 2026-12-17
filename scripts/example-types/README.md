# Static SDK example checks

From the repo root, install the fixture's locked dependencies with
`npm ci --prefix scripts/example-types --ignore-scripts`. This install is
separate from the docs build. Run:

- `pnpm check:examples` to check opted-in snippets in tracked docs.
- `pnpm check:examples:changed` to check changed docs against the merge base
  with `origin/main`, or pass `--changed=upstream/main` to choose a different
  base. This includes edits to tracked files in the working tree.
- `node --test scripts/example-types/check.test.mjs` to test the checker.

Tag a standalone, top-level JS or TS code fence with `test` to opt in. Import
everything the example needs. To audit titled blocks, add `--include-titled`;
`test-skip` always excludes a block. Do not opt in partial snippets that rely on
surrounding prose or on neighboring code blocks.

The checker reports source file, line and column. It uses strict TypeScript
checking with the pinned Stellar JavaScript SDK; JavaScript is checked with
`checkJs`. It does not emit, execute, or send requests from snippets. It does
not check Rust, Python or other languages, nested fences, or runtime behavior.
Bump the fixture SDK and lockfile together when deliberately testing against a
new SDK version. These commands are not part of the site's default checks.
