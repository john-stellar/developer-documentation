---
name: update-xdr-references
description: Audit and update Stellar XDR schema citations, GitHub line anchors, and adjacent schema descriptions in the docs. Use when a protocol release moves or changes a definition, or when a link points to the wrong XDR symbol or version.
---

# Update XDR references

Update citations to canonical Stellar XDR definitions without changing which
protocol version a passage describes. This is separate from updating SDK examples,
RPC schemas, or the network support matrix.

## 1. Determine scope and inventory references

Use the paths, symbols, and target release requested by the user. Without a target
release, audit the existing refs and fix anchors within those refs; don't do a
repo-wide version bump.

```sh
git grep -n -E 'github\.com/stellar/stellar-xdr/(blob|tree)/' -- docs snippets
```

For each candidate, record the file, current ref and anchor, symbol, and whether
the passage describes current behavior, a historical version, or an unreleased
feature. Check Markdown reference definitions and JSX links as well as inline
links. Keep historical comparisons pinned; don't move an SDK or CAP citation
just because it mentions an XDR type.

## 2. Verify the definition and choose the anchor

- Start with [stellar/stellar-xdr](https://github.com/stellar/stellar-xdr), the
  schema source, and its [releases](https://github.com/stellar/stellar-xdr/releases).
  Resolve the intended release tag or commit; don't infer it from an SDK's
  version number. A repo landing link can stay unversioned, but a line citation
  should use a verified release tag or full commit SHA. Never guess a ref.
- In a disposable checkout of the schema repo, locate each definition at the
  exact ref (example: the Protocol 30 `SCAddress` union):
  `git grep -n -E '^union SCAddress[[:space:]]' v30.0 -- '*.x'`.
  Read the complete declaration, including its discriminant enum when relevant,
  and use numbered lines from that exact blob. A URL returning HTTP 200 does
  not prove its fragment names the right symbol.
- For a migration between refs, compare both definitions and the nearby prose.
  Check arms, discriminants, names, types, bounds, extensions, and stated first
  protocol version. Update only the lines needed to match verified behavior.
  If a symbol moved or no longer exists, find its replacement and explain the
  change; don't redirect readers to a similarly named symbol.
- A schema release alone doesn't prove activation on a specific network. If
  the requested release or feature status can't be verified, report the affected
  references as unresolved rather than relabeling them as current.

## 3. Verify the diff

For each changed link, open the canonical blob at the new ref and confirm the
file, exact symbol, and full line span. Keep character anchors only if both ends
still select the intended text. Run `git diff --check` and the repository's
format check for touched MDX. Review nearby examples and generated artifacts for
relevance; don't regenerate or rewrite them just to update an XDR citation.

Report the scope, verified schema ref, changed references, and any historical or
ambiguous links left unchanged. Do not commit, publish, or merge unless requested.

### Example: current versus historical

On the [XDR guide](https://developers.stellar.org/docs/learn/fundamentals/data-format/xdr),
the [Protocol 30 SCAddress definition](https://github.com/stellar/stellar-xdr/blob/v30.0/Stellar-contract.x#L179-L215)
includes both the enum and all union arms. The guide also cites
[SorobanTransactionMeta at a historical commit](https://github.com/stellar/stellar-xdr/blob/c1a58e2f81a4d1b02adc6db9914e6f51960e1ce3/Stellar-ledger.x#L410)
to illustrate schema evolution. A requested update to current schema references
does not move the historical citation.
