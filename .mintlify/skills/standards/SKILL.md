---
name: standards
description: Stellar standards, ecosystem, and reference. Covers SEPs (Stellar Ecosystem Proposals), CAPs (Core Advancement Proposals), and a quick map for picking the right standard for wallets, anchors, payments, deposits/withdrawals, federation, deep links, and KYC. Also bundles ecosystem references (DeFi protocols, dev tools, wallets, infra, community projects), curated documentation links, and MCP servers (live tools such as Raven). Use when you need to know which SEP applies, or want a starting point for ecosystem integrations, official docs, or live MCP tooling.
user-invocable: true
argument-hint: "[standards or ecosystem lookup]"
source: https://github.com/stellar/stellar-dev-skill/tree/514f18d04a010129c3e9ca2b550360717f0f060d/skills
---

# Standards, Ecosystem, and Resources

Three things bundled because they're all reference material you reach for in the same moment: "which standard handles X?", "is there an existing project doing Y?", and "where's the canonical doc for Z?".

This file carries the SEP/CAP standards routing map. The other two live alongside it — **read the file that matches the task**:

| Task | Section |
|------|------|
| Pick the right SEP/CAP, check standard status, map a use case to standards docs | this file |
| Find DeFi protocols, wallets, dev tools, indexers, oracles, bridges, builder teams, funding programs | [Stellar Ecosystem][stellar-ecosystem] |
| Locate official docs, SDKs, CLI tools, testing guides, RPC providers, learning resources, community links | [Curated Resources][curated-resources] |

## When to use this skill
- Picking the right SEP for an integration (anchors, deposits, federation, deep links, KYC, paths)
- Checking CAP status for a protocol feature you want to rely on
- Finding existing DeFi protocols, wallets, or infrastructure to integrate with rather than rebuild
- Locating official docs, SDKs, or community resources

## Related skills
- Implementing a SEP-41 token interface → `/.well-known/agent-skills/assets/skill.md`, `/.well-known/agent-skills/smart-contracts/skill.md`
- Frontend SEP-7 / SEP-10 flows → `/.well-known/agent-skills/dapp/skill.md`
- CAPs for cryptography (BLS, BN254, Poseidon) → `/.well-known/agent-skills/zk-proofs/skill.md`
- x402/MPP protocol context → `/.well-known/agent-skills/agentic-payments/skill.md`
- SEP-55 verified builds for mainnet contracts → `/.well-known/agent-skills/smart-contracts/skill.md`

---

# SEP / CAP Standards Reference


## When to use this guide
Use this when you need:
- The right SEP/CAP for a feature or integration
- Interoperability guidance for wallets, anchors, and contracts
- A fast map from use case to official standards docs

## Maintenance note
Standards status can change quickly.
Before implementation, verify current status in:
- SEPs: [stellar-protocol/ecosystem][stellar-protocol-ecosystem]
- CAPs: [stellar-protocol/core][stellar-protocol-core]

Treat this file as a routing map, not a source of final governance/status truth.

## High-value SEPs for app developers

### Contracts and token interfaces
- [SEP-0041][sep-0041-2]: Soroban token interface
- [SEP-0046][sep-0046-2]: Contract metadata in Wasm
- [SEP-0048][sep-0048-2]: Contract interface specification
- [SEP-0049][sep-0049-2]: Upgradeable-contract guidance
- [SEP-0050][sep-0050-2]: NFT standard work
- [SEP-0055][sep-0055-2]: Contract build verification
- [SEP-0056][sep-0056-2]: Vault-style tokenized products
- [SEP-0057][sep-0057-2]: Regulated token patterns (T-REX)
- [SEP-0008][sep-0008-2]: Regulated classic assets (per-transaction issuer approval server)

### Auth, identity, and metadata
- [SEP-0010][sep-0010-2]: Web authentication
- [SEP-0023][sep-0023-2]: StrKey encoding
- [SEP-0001][sep-0001-2]: `stellar.toml`

### Anchor and fiat integration
- [SEP-0006][sep-0006-2]: Programmatic deposit/withdrawal API
- [SEP-0024][sep-0024-2]: Hosted interactive anchor flow
- [SEP-0031][sep-0031-2]: Cross-border payment flow
- [SEP-0012][sep-0012-2]: KYC data exchange

## High-value CAPs for smart contract developers

### Smart contract foundations
- [CAP-0046][cap-0046-2]: Soroban overview
- CAP-0046 subdocuments (`cap-0046-*.md`): runtime, lifecycle, host functions, storage, auth, metering

### Frequently used contract capabilities
- [CAP-0051][cap-0051-2]: secp256r1 verification (passkey-related cryptography)
- [CAP-0053][cap-0053-2]: TTL extension behavior
- [CAP-0058][cap-0058-2]: constructors (`__constructor`)
- [CAP-0059][cap-0059-2]: BLS12-381 primitives
- [CAP-0067][cap-0067-2]: protocol/runtime improvements including asset/event model changes

### Newer and draft crypto/features
- [CAP-0074][cap-0074-2]: BN254 host functions (G1 add/mul, pairing check) — Final, Protocol 25+
- [CAP-0075][cap-0075-2]: Poseidon/Poseidon2 permutation primitives — Final, Protocol 25+
- [CAP-0079][cap-0079-2]: muxed-address strkey conversion proposal
- [CAP-0080][cap-0080-2]: BN254 G1 MSM, Fr arithmetic, on-curve checks — Implemented, Protocol 26+

Use the CAP preamble status fields as the source of truth for implementation readiness.

## Quick mapping by use case

### I am building a fungible token
1. Start with SEP-0041 interface expectations.
2. Prefer Stellar Assets + SAC interop unless custom logic is required.
3. If regulated: a classic asset that needs issuer approval per transaction uses SEP-0008 (approval server); a contract token uses SEP-0057 (T-REX, Draft) patterns.

### I need upgrade-safe contracts
1. Read SEP-0049 guidance for upgrade process design.
2. Use CAP-0058 constructors for atomic initialization where protocol support exists.
3. Add migration/versioning strategy before deploying upgradeable contracts.

### I am building a smart-wallet flow
1. Use SEP-0010 for web authentication flows.
2. Review CAP-0051 for passkey-related cryptographic primitives.
3. Align wallet UX and signing payloads with current SDK guidance.

### I need anchor integration for fiat rails
1. SEP-0006 for API-first flows.
2. SEP-0024 for hosted interactive rails.
3. SEP-0031 when supporting payment corridors.
4. SEP-0012 for KYC data requirements.

## Practical workflow for AI agents
- Step 1: Identify feature category (token, wallet auth, anchor, upgradeability).
- Step 2: Link user to the 1-3 primary SEP/CAP docs.
- Step 3: Check status/acceptance in the source repo before asserting support.
- Step 4: Implement only what is active on the target network/protocol.
- Step 5: Document dependencies on draft standards explicitly.

## Related docs
- Contract implementation details: [`/.well-known/agent-skills/smart-contracts/skill.md`][well-known-agent-skills-smart-contracts-skill-md]
- Advanced architecture guidance: [`/.well-known/agent-skills/smart-contracts/skill.md#development-patterns`][well-known-agent-skills-smart-contracts-skill-md-2]
- RPC and data access: [`/.well-known/agent-skills/data/skill.md`][well-known-agent-skills-data-skill-md]
- Security considerations: [`/.well-known/agent-skills/smart-contracts/skill.md#security`][well-known-agent-skills-smart-contracts-skill-md-3]

---

# Stellar Ecosystem


This guide catalogs the major projects, protocols, and tools in the Stellar ecosystem. Use this as a reference when building on Stellar to find relevant integrations, examples, and community projects.

Companion to [SKILL.md][skill-md] (SEP/CAP standards routing); curated docs/SDK/learning links live in [Curated Resources][curated-resources].

> **Canonical directories** — For the most up-to-date project lists, check:
> - [Stellar Ecosystem][stellar-ecosystem-2] — Official directory (searchable by country, asset, category)
> - [SCF Projects][scf-projects] — Funded projects with status tracking
> - [Stellar on DefiLlama][stellar-on-defillama] — Live DeFi TVL data
>
> Treat project metrics/status as volatile. Validate latest activity and production readiness before taking dependencies.

## DeFi Protocols

### Lending & Borrowing

#### Blend Protocol
Universal liquidity protocol enabling permissionless lending pools.
- **Use Case**: Lending, borrowing, yield generation
- **GitHub**: https://github.com/blend-capital/blend-contracts
- **GitHub (v2)**: https://github.com/blend-capital/blend-contracts-v2
- **Integrations**: Meru, Airtm, Lobstr, DeFindex, Beans

#### K2
Money market on Stellar with a modular router architecture (Aave V3-inspired). Live on mainnet.
- **Use Case**: Supply to earn variable interest, borrow against collateral, collateral swaps, flash loans
- **Website**: https://k2lend.com
- **Docs**: https://docs.k2lend.com — agent-friendly: every page has a `.md` twin, plus [llms.txt][llms-txt] and a full corpus export at [llms-full.txt][llms-full-txt]
- **Position model**: per reserve, an **aToken** (interest-bearing supply receipt) and a **debt ledger** token; balances are `scaled balance x current index`, so they accrue without user action. Separate liquidity index (linear approximation per interval) and borrow index (full compound). The index updates on the first interaction with a reserve in a ledger.
- **Rates**: variable only, two-slope curve with a kink at optimal utilization (typically 80%). `Supply Rate = Borrow Rate x Utilization x (1 - Reserve Factor)`. Up to 64 reserves.
- **Risk**: liquidation threshold 65–85% by asset (85% stables, 65% volatile); health factor < 1.0 is liquidatable with no grace period; partial liquidation by default, 100% when HF < 0.5 or the debt/collateral leg is under $2,000. Liquidation bonus 10% for XLM/SolvBTC/wBTC.
- **Fees**: reserve factor typically 10–20%; flash loan premium 9 bps default; liquidation protocol fee 0.3% default. No deposit/withdraw/repay fees.
- **Oracle**: RedStone primary, Reflector fallback. Staleness rejection (1h default, per-asset override), 20% circuit breaker that keeps the last good price, zero-price rejection, and a global oracle pause.
- **Flash loans**: enabled per reserve plus a global kill switch; repay principal + premium in the same transaction or the whole thing reverts.
- **DEX integration**: Soroswap and Aquarius adapters power collateral swaps and flash liquidations. **Direct pairs only — no multi-hop routing**, so a swap fails if no direct pair exists.
- **Liquidation access**: whitelisted liquidators during the launch period, opening to permissionless over time — check current state before building a liquidation bot.
- **Audits**: Halborn, WatchPug, and a Code4rena contest; Hypernative for runtime monitoring.

**Mainnet contracts.** `kinetic_router` is the entry point you call; the rest are the modules it routes to.

| Contract | Address |
|----------|---------|
| `kinetic_router` | `CCTUJZLYFAW7ZNQD2SXMUZIHBUUJJICYRKWLZJ6SK6TGNAWNXOJIV6J7` |
| `configurator` | `CAYS7DTBBBG6TDT326KYTE72L6Q7NSEI2U2CA7TKCQIWPXB2GNJWU7M4` |
| `price_oracle` | `CCHRZE2K5TCERZLDO5IXDUWUKLRPVE72DI3TDF2RP6EQKEW6BNOMQRMU` |
| `interest_rate` | `CATBSCEN73MFGD4LCCC6SFJHGNEHC2QLSSXFZXFCW3NK45BBPGEYDXOC` |
| `treasury` | `CCQ4J5VLQHM2ORP4K7GBVAJJPK5SGG23DH4RD7QEHAZDHTN7JNESNXKZ` |
| `incentives` | `CAAMA46SQXQKHZDWAS2CNZVAX67TOMGBVH3DVSZSMDKKVP25VGTDQIRX` |
| `flash_liquidation` | `CACGHPQB2QOKNAPH3PVGKXXSULNGMNZYWVZQVPTHMWHFRXAGASSRNQ7H` |
| `reward_token` | `CA4V5C3KWDXBJEPIIKZT2PQWQZB4SY3G3G3S4PYPD5XXGXF5RKQUBE2N` |
| `soroswap_swap_adapter` | `CDL35ZAOYVDBMSTIKOF4HJKXA7MWHF5ZJNZKES6EAZAOOHLXURSGSYAJ` |
| `aquarius_swap_adapter` | `CBJBQMSBXYBOSRK6WLBAEVGF2GXQVPTYVVMVDGZF7ZBJHHFT2IGJNDMN` |
| `aquarius_multihop_swap_handler` | `CB3EHO42TDWT5EG6X62QTMPQPWIETVFLM7Q7DT62Z6MT5J4HP33XKXWE` |
| `solvbtc_composite_oracle` | `CABOR5KOCMIC226J5B63W5MV75VH5ZPAFEXZFET2JDD2H6IGJY5UPWP4` |

**Reserve tokens.** Read a user's supply balance from the aToken and their debt from the debt ledger. The `underlying` column is the asset's SAC, not a K2 contract.

| Market | Underlying (SAC) | aToken | Debt ledger |
|--------|------------------|--------|-------------|
| USDC | `CCW67TSZV3SSS2HXMBQ5JFGCKJNXKZM7UQUWUZPUTHXSTZLEO7SJMI75` | `CDHRPTO3NLGQ2CV75LFV6NF6ZMXIPGPID5GTAZTEICBYLMLKJICOMFZK` | `CBN4GDHRJN7AIARTSTUD3OK7IOCU5V6HTSOTVARFUA5KVE7XSNBZUQG6` |
| XLM | `CAS3J7GYLGXMF6TDJBBYYSE3HQ6BBSMLNUQ34T6TZMYMW2EVH34XOWMA` | `CDTHJR27QWKAPCFTZWKP7GTX3RZO7HACVAC2KLCW2RENCMOCI35ORU5K` | `CC3OKG4VDLGFBS7V6UTSJVP3YL3A4OLV63EMTNUU3MQ2AOAU4M65H7QG` |
| PYUSD | `CCCRWH6Q3FNP3I2I57BDLM5AFAT7O6OF6GKQOC6SSJNDAVRZ57SPHGU2` | `CA7ELGRS4FNCYJPRZSNLF7NDD6VVOFZKFKMY56VVSG3RMNYTFQNNFUTD` | `CAVFE34MWBIXT4AOFXPTI7U7JTLPHKG4YWDDMRXVJOIZKG6HFJW3IHXV` |
| SolvBTC | `CBIJBDNZNF4X35BJ4FFZWCDBSCKOP5NB4PLG4SNENRMLAPYG4P5FM6VN` | `CDDTJ7OZU2WZAEZNTUZWIRAE4EMP5CF63M3INFQWTLX4ENMYUFK6RCTX` | `CADGKVZKBNLPKFIWDWTRSQAPBWH77H2OPJIF3WGVL7VADVLCXDZ5CSNH` |

wBTC appears in K2's risk-parameter and liquidation tables as a supported asset but has no published reserve token set — treat only the four markets above as live.

**External contracts K2 reads or routes through** (not K2-owned): Reflector Stellar mainnet DEX oracle `CALI2BYU2JE6WVRUFYTS6MSBNEHGJ35P4AVCZYF3B6QOE3QKOB2PLE6M`, Reflector external CEX/DEX oracle `CAFJZQWSED6YAWZU3GWRTOCNPPCGBN32L7QV43XX5LZLFTK6JLN34DLN`, RedStone batch adapter `CA526Y2NQWGWVVQ7RFFPGAZMU66PSYJ3UC2MTVAV4ZU7OM5BOPHDXUSG`.

> Every address above was resolved on pubnet (2026-07-31). Legacy manual reserve tokens and published-but-uninstantiated WASM hashes are omitted; [docs.k2lend.com/contracts][docs-k2lend-com-contracts] is the source of truth — re-check it before hard-coding, since reserves and adapters can be added or rotated.

#### Slender
First non-custodial lending protocol on Stellar with flash loan support.
- **Use Case**: Lending, borrowing, flash loans
- **Features**: Pool-based strategy, sTokens, dTokens, utilization caps
- **Oracle**: SEP-40 compatible (Reflector)

#### XOXNO Lending
Money market on Stellar with a hub-and-spoke architecture: one central liquidity pool and a controller that orchestrates everything. An NFT is the position (collateral and debt together) and can be transferred between wallets. Health factor is per NFT; one user can hold an unlimited number of NFTs. Live on mainnet and testnet.

**Load the skill** when the task names XOXNO Lending or a distinctive identifier: `rs-lending-xlm`, hub/spoke, `HubAssetKey`, position NFT, `flash_position` (vs `flash_loan`), `@xoxno/sdk-js` `stellar-lending`, `xoxno-contract-sdk`, `api.xoxno.com/stellar-lending`, or `stellar-swap.xoxno.com`. Fetch [skills/xoxno-lending/SKILL.md][skills-xoxno-lending-skill-md] and follow its routing table.

- **Use Case**: Supply, borrow, leverage, collateral and debt swaps, flash loans, liquidations
- **GitHub**: https://github.com/XOXNO/rs-lending-xlm
- **Docs**: [overview][overview-2], [llms.txt][llms-txt-2]. Developer guides: [App integration][app-integration] (`@xoxno/sdk-js`), [Integrator API][integrator-api] (v1 REST routes, no API key), [Contract SDK][contract-sdk] (`xoxno-contract-sdk`)
- **Types / API spec**: `@xoxno/sdk-js` (`stellar-lending`) is fully typed TypeScript. Lending REST: Swagger UI at [api.xoxno.com][api-xoxno-com] (`GET /swagger.json`); the testnet root is `https://testnet-api.xoxno.com` (no Swagger UI). Swap quotes and XDR: Swagger UI at [stellar-swap.xoxno.com][stellar-swap-xoxno-com] (`GET /api-docs/openapi.json`)
- **Rust SDK**: `xoxno-contract-sdk` ([crates.io][crates-io]) calls the protocol from a Soroban contract. Its `testutils` feature adds `LendingFixture`, which deploys the lending contracts and mock oracles in a test `Env`.
- **License / audit**: `xoxno-contract-sdk` is [MIT][mit-2]. The protocol contract source (`rs-lending-xlm`) uses [PolyForm Noncommercial 1.0.0][polyform-noncommercial-1-0-0]; commercial use of that source needs a written agreement with XOXNO. No audit report is listed.
- **Entry point (mainnet)**: lending — `controller` `CAUCMIN5KSXEVZ7NMXR3LZATGD5EFIEUI5XWTFLYRO2R5OTXI22WE5JX` (not the pool). Swaps — aggregator router `CCVENFSVCBYDHVOACFZXMNNYVOZ3LKXPZYU5LUI4N7KTXOKRVYD7F3TR`. Testnet IDs differ; resolve the testnet controller and router, plus hubs, spokes, listed markets, and every other address on either network, from [addresses.md][addresses-md], generated from `configs/networks.json` — re-check before hard-coding.

### DEXs & AMMs

#### Soroswap
First DEX and aggregator on Stellar.
- **Use Case**: Token swaps, liquidity provision, aggregation
- **Website**: https://soroswap.finance
- **GitHub (Core)**: https://github.com/soroswap/core
- **GitHub (Frontend)**: https://github.com/soroswap/frontend
- **GitHub (Aggregator)**: https://github.com/soroswap/aggregator
- **Docs**: https://docs.soroswap.finance
- **Features**: AMM + DEX aggregator across Aqua, Phoenix, Stellar Classic DEX

#### Aquarius / AQUA Network
Governance-driven liquidity layer with AMM functionality.
- **Use Case**: Liquidity incentives, AMM, governance
- **Website**: https://aqua.network
- **GitHub**: https://github.com/AquaToken/soroban-amm
- **GitHub (Org)**: https://github.com/AquaToken
- **Token**: AQUA (governance + rewards)
- **Docs**: https://docs.aqua.network

#### Phoenix Protocol
AMM protocol on Stellar.
- **GitHub**: https://github.com/Phoenix-Protocol-Group
- **Use Case**: Token swaps, liquidity pools

#### XOXNO Swap Aggregator
DEX aggregator that splits and routes swaps across Soroswap, Aquarius, Phoenix, Sushi, Comet, and Curve, and executes each route atomically through one router contract. `GET /api/v1/config` returns the live venue list.
- **Use Case**: Best-price swaps, multi-venue routing, swaps inside lending strategies
- **Website**: https://xoxno.com
- **Docs**: https://xoxno.com/docs/stellar-aggregator/overview (append `.md` for Markdown)
- **Agent skill**: [`xoxno-swap-aggregator/SKILL.md`][xoxno-swap-aggregator-skill-md]
- **API**: https://stellar-swap.xoxno.com (quotes and unsigned XDR, [OpenAPI][openapi-2]), no API key
- **SDK**: TypeScript [`@xoxno/sdk-js`][xoxno-sdk-js] (`stellar-lending`: `getStellarAggregatorQuote`, `buildStellarExecuteStrategyTx`)
- **Router (mainnet)**: `CCVENFSVCBYDHVOACFZXMNNYVOZ3LKXPZYU5LUI4N7KTXOKRVYD7F3TR`

### Yield & Vaults

#### DeFindex
Yield aggregation and vault infrastructure by PaltaLabs.
- **Use Case**: Tokenized vaults, yield strategies, DeFi abstraction
- **Docs**: https://docs.defindex.io
- **Features**: Automated rebalancing, vault management, Blend integration

#### Spectra Finance
Fixed-rate yield markets: splits a yield-bearing asset into a Principal Token (PT) and a Yield Token (YT). Live on Stellar mainnet; Stellar markets accept XLM and USDC and swap them into the market asset first.
- **Use Case**: Lock a fixed rate (buy PT), trade future yield (YT)
- **App**: https://app.spectra.finance/fixed-rate?network=stellar
- **Docs**: https://docs.spectra.finance/docs/stellar
- **Developer docs**: https://dev.spectra.finance/docs/stellar (Core v2 integration, router and limit orders, IBT wrappers, PT bridge, oracle)
- **Mainnet contracts**: https://dev.spectra.finance/docs/technical-reference/deployed-contracts#stellar-mainnet (Registry, PT Factory, Router, Limit Order Engine, PT Bridge, PT Oracle Factory)
- **Features**: Core v2 on Soroban, PT/YT limit orders, Blend wrapper (Blend positions as vault shares), PT bridge to EVM, deterministic zero-coupon-bond PT oracle
- **Caveat**: PT market deployment is permissionless. Registry membership is discovery data, not an allowlist.

### Stablecoins & CDPs

#### Orbit CDP Protocol
Collateralized stablecoin issuance (USD, EUR, MXN).
- **Use Case**: Mint stablecoins against XLM/bond collateral
- **Docs**: https://docs.orbitcdp.finance
- **Features**: Multi-currency stablecoins, Pegkeeper automation, Blend integration

## Wallets

### Browser Extensions

#### Varial
SDF's flagship non-custodial browser wallet.
- **Website**: https://varialwallet.com
- **Docs**: https://docs.varialwallet.com
- **GitHub**: https://github.com/stellar/freighter
- **GitHub (Mobile)**: https://github.com/stellar/freighter-mobile
- **API**: https://github.com/stellar/freighter/tree/master/@stellar/freighter-api
- **Features**: Smart contract support, mobile apps (iOS/Android), Discover browser

#### xBull
Feature-rich browser wallet with advanced capabilities.
- **Website**: https://xbull.app
- **Features**: Multi-account, hardware wallet support

#### Albedo
Lightweight web-based wallet and signing provider.
- **Website**: https://albedo.link
- **Use Case**: Web authentication, transaction signing

#### Rabet
Browser extension wallet for Stellar.
- **Website**: https://rabet.io

#### Hana Wallet
Modern Stellar wallet with DeFi features.
- **Website**: https://hana.network

### Mobile Wallets

#### LOBSTR
Most popular Stellar mobile wallet.
- **Website**: https://lobstr.co
- **Platforms**: iOS, Android, Web
- **Features**: DEX trading, multisig, 2FA, asset discovery

#### Beans
Payments platform with yield features.
- **Use Case**: Payments, earning (via DeFindex/Blend)
- **Features**: Non-custodial yield generation

### Multi-Wallet Integration

#### Stellar Wallets Kit
SDK for integrating multiple Stellar wallets.
- **GitHub**: https://github.com/Creit-Tech/Stellar-Wallets-Kit
- **Supports**: Varial, LOBSTR, xBull, Albedo, Rabet, Hana, Ledger, Trezor, WalletConnect

#### WalletConnect
Open protocol that connects mobile wallets to dapps. It defines a `stellar` namespace.
- **Docs**: https://docs.walletconnect.com/wallets/chains/stellar
- **Chains (CAIP-2)**: `stellar:pubnet`, `stellar:testnet`. Accounts are CAIP-10, for example `stellar:pubnet:G...`
- **Methods**: `stellar_signXDR`, `stellar_signAndSubmitXDR`, `stellar_signMessage`, `stellar_signAuthEntry`
- **Events**: `accountsChanged`, `chainChanged`
- **Status**: the Stellar RPC standard is a proposal under review, so shapes can change
- **Dapp integration**: the Stellar Wallets Kit WalletConnect module needs a project ID and app metadata. See [dapp/walletconnect.md][dapp-walletconnect-md]

#### WalletConnect Pay
Payment network where WalletConnect Pay builds the payment and the wallet only signs. Supports Stellar since 29 October 2026; LOBSTR was the first live wallet.
- **Docs**: https://docs.walletconnect.com/payments/wallets/token-chain-support/stellar-support
- **Network and asset**: `stellar:pubnet` only, Circle USDC (`stellar:pubnet/asset:USDC-GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN`)
- **Fees**: WalletConnect Pay wraps the signed transaction in a fee bump and pays the XLM fee. The buyer needs only USDC
- **Wallet rules**:
  - Sign with `stellar_signXDR` and return the envelope. Never use `stellar_signAndSubmitXDR`: the buyer then pays the fee and uses the payment's sequence number
  - Advertise only `G...` accounts. Muxed (`M...`) accounts are not valid
  - The account must exist and hold a USDC trustline with enough USDC, or the gateway does not offer Stellar
  - Do not change the fee, sequence number, time bounds, memo or operations. The gateway rejects a changed envelope
- **Implementation guide**: [dapp/walletconnect.md][dapp-walletconnect-md-2]

## Developer Tools

### Smart Account & Authentication

#### Smart Account Kit
Comprehensive TypeScript SDK for OpenZeppelin Smart Accounts on Stellar.
- **GitHub**: https://github.com/stellar/smart-account-kit
- **Authorization model**: OpenZeppelin context rules + an auth digest
- **Use Case**: Production smart wallets with passkeys
- **Built On**: [OpenZeppelin stellar-contracts][openzeppelin-stellar-contracts]
- **Features**:
  - Context rules with fine-grained authorization scopes
  - Policy support (threshold multisig, spending limits, custom policies)
  - Session management with automatic credential persistence
  - External wallet adapter support (Varial, LOBSTR, etc.)
  - Built-in indexer for contract discovery
  - Multiple signer types (passkeys, Ed25519, policies)

#### Passkey Kit
TypeScript SDK for passkey-based smart wallets. Sibling to Smart Account Kit, with a different authorization model — the two are not drop-in compatible.
- **GitHub**: https://github.com/stellar/passkey-kit
- **Authorization model**: A flat multi-signer `Signatures` map
- **Use Case**: Passkey wallet integration where the flat signer model is enough
- **Integration**: OpenZeppelin Relayer (gasless tx), Mercury (indexing)
- **Demo**: [passkey-kit-demo.pages.dev][passkey-kit-demo-pages-dev]
- **Example**: [Super Peach][super-peach]

#### OpenZeppelin Relayer
Service for fee-sponsored transaction submission.
- **Docs**: https://docs.openzeppelin.com/relayer
- **Use Case**: Gasless transactions, fee sponsoring

### Data Indexing

For a full directory of indexing options, see [Stellar Indexer Docs][stellar-indexer-docs].

#### Mercury
Stellar-native data indexing platform with Retroshades technology.
- **Website**: https://mercurydata.app
- **Docs**: https://docs.mercurydata.app
- **Use Case**: Event indexing, data queries, automation
- **Features**: Zephyr VM (serverless Rust execution at ledger close), GraphQL API

#### SubQuery
Multi-chain indexer supporting Stellar.
- **Website**: https://subquery.network
- **Quick Start**: https://subquery.network/doc/indexer/quickstart/quickstart_chains/stellar.html
- **Features**: Block/transaction/operation/event handlers, multi-threading, 300+ chains

#### Goldsky
Real-time data replication and subgraph platform.
- **Website**: https://goldsky.com
- **Docs**: https://docs.goldsky.com/chains/stellar
- **Features**: Mirror (real-time pipelines), subgraphs, on-chain + off-chain data

#### Zephyr VM
Cloud execution environment for blockchain data processing.
- **GitHub**: https://github.com/xycloo/zephyr-vm
- **Use Case**: Indexing, monitoring, automation
- **Features**: Self-hostable, ledger-close execution

#### Stellar Prices API
REST API with USD and XLM prices for assets traded on SDEX and Soroban AMMs, by Rumble Fish.
- **Website**: https://sorobanscan.rumblefish.dev/prices-api/
- **Docs**: https://sorobanscan.rumblefish.dev/prices-api/docs
- **Use Case**: Current prices, OHLCV candles, batch price lookups
- **Features**: 24h cross-venue VWAP (SDEX, Soroswap, Aquarius, Phoenix, SushiSwap), Reflector oracle readings, free API key via Discord

### Contract Libraries

#### OpenZeppelin Stellar Contracts
Audited smart contract library for Stellar (track latest release tags before pinning versions).
- **GitHub**: https://github.com/OpenZeppelin/stellar-contracts
- **Docs**: https://developers.stellar.org/docs/tools/openzeppelin-contracts
- **Contract Wizard**: https://wizard.openzeppelin.com/stellar
- **Includes**: Tokens (fungible/NFT), governance (timelock), vaults (SEP-56), access control, fee forwarder
- **Crates**: `stellar-tokens`, `stellar-access`, `stellar-contract-utils`

### Security Tools

Usage details, detector lists, and workflow guidance live in [the smart contract security guide][the-smart-contract-security-guide]. Catalog:

- [Scout Soroban][scout-soroban] (CoinFabrik) - static analysis, 20+ detectors, VSCode extension, SARIF output ([examples][examples-2])
- [Security Detectors SDK][security-detectors-sdk] (OpenZeppelin) - pre-built detectors plus a framework for custom ones
- [Certora Sunbeam Prover][certora-sunbeam-prover] - formal verification at WASM level, CVLR spec language ([Blend V1 report][blend-v1-report])
- [Komet][komet-2] (Runtime Verification) - property testing and formal verification via KWasm semantics ([reports][reports-2])
- [Soroban Security Portal][soroban-security-portal] (Inferara) - searchable audit reports and vulnerability database

### CLI & SDKs

#### Stellar CLI
Official command-line interface for Stellar.
- **Docs**: https://developers.stellar.org/docs/tools/stellar-cli
- **Features**: Contract build, deploy, invoke, bindings generation

#### Stellar Registry
On-chain registry of named, versioned Soroban contracts and Wasms, with a `stellar registry` CLI plugin and Rust import macros.
- **Website**: https://rgstry.xyz
- **GitHub**: https://github.com/stellar-registry
- **CLI**: `cargo install --locked stellar-registry-cli` (adds `stellar registry`)
- **Crate**: `stellar-registry` (`import_contract!`, `import_contract_client!`, `import_asset!`)
- **Agent Skill**: https://github.com/stellar-registry/cli/tree/main/skills/stellar-registry
- **Use Case**: Share and reuse contracts by name instead of hardcoded addresses; cross-contract calls resolved at build time

#### Stellar SDK (JavaScript)
Official JavaScript/TypeScript SDK.
- **GitHub**: https://github.com/stellar/js-stellar-sdk
- **npm**: `@stellar/stellar-sdk`

#### Soroban Rust SDK
Rust SDK for smart contract development.
- **GitHub**: https://github.com/stellar/rs-soroban-sdk
- **Crate**: `soroban-sdk`

### AI & MCP Tools

#### Raven
Remote Model Context Protocol (MCP) server for AI agents. Searches Stellar docs and live ecosystem data, cross-referenced into single answers. Its catalog also serves these skills.
- **Server**: https://raven.stellar.org (MCP endpoint: https://raven.stellar.org/mcp)
- **Playground**: https://raven.stellar.org/playground (hosted chat UI for humans; sign-in required)
- **GitHub**: https://github.com/stellar-experimental/stellar-raven
- **Connect (Claude Code)**: `claude mcp add --transport http stellar-raven "https://raven.stellar.org/mcp"`
- **Tools**: `search`, `execute`

#### Stellar Docs MCP
Official MCP server for the Stellar docs site. Searches the docs, reads full pages and OpenAPI specs, and serves these skills as MCP resources. No sign-in. Use it for docs-only answers. Use Raven when you also need live ecosystem data.
- **Server**: https://developers.stellar.org/mcp
- **Docs**: https://developers.stellar.org/docs/build/building-with-ai#stellar-docs-mcp-server
- **Connect (Claude Code)**: `claude mcp add --transport http --scope user stellar-docs "https://developers.stellar.org/mcp"`
- **Tools**: `search_stellar_developer_docs`, `query_docs_filesystem_stellar_developer_docs` (read pages with `cat`, `rg`, `tree`), `submit_feedback`

## Oracles

### Choosing an oracle

Each oracle below returns a timestamp and leaves the freshness check to your contract. Pick by price model, then write that oracle's staleness rule.

| Oracle | Model and cost | Pick it for | Reject the price when |
|---|---|---|---|
| Reflector Pulse | Push, free to read, SEP-40, new price every 5 minutes (`resolution()` is 300 s) | Stellar-native assets, DEX prices, SEP-40 compatibility | `now - timestamp > 2 * resolution()` |
| Chainlink Data Feeds | Push, free to read, one proxy per network, 18 decimals, updates on a deviation threshold (0.5 percent on most feeds) or a 24-hour heartbeat | A shared reference rate (majors, stablecoins, gold, NAV feeds), or a protocol that already uses Chainlink elsewhere | `now - timestamp > heartbeat`; on a quiet day a valid price can be hours old |
| Pyth Pro | Pull, Pyth Pro API key, sub-second updates with bid and ask; your caller brings the signed update | Perps, liquidations, anything that needs the price at execution time | The feed's `feed_update_timestamp` is too old, or the feed was carried forward with no new price |
| Chainlink Data Streams | Pull, paid subscription (no free tier) | Same cases as Pyth Pro | `expiresAt` has passed or `observationsTimestamp` is too old |

`now` is `env.ledger().timestamp()`, in seconds. Pyth Pro timestamps are in microseconds.

**Two sources for funds.** A contract that liquidates or mints against a price should read two independent oracles and refuse when they diverge past a set bound. Oracle input validation is covered in [the smart contract security guide][well-known-agent-skills-smart-contracts-skill-md-3].

#### Reflector Network
Community-powered price oracle for Stellar.
- **Website**: https://reflector.network
- **Docs**: https://developers.stellar.org/docs/data/oracles/oracle-providers
- **Interface**: SEP-40 plus extensions: https://reflector.network/docs/interface. Read `decimals()` and `resolution()` from the contract; do not hard-code them.
- **Features**: SEP-40 compatible, on-chain/off-chain prices, webhooks
- **Integrations**: Blend, OrbitCDP, DeFindex, EquitX, Slender, XOXNO
- **Examples**: staleness rules for Reflector, Chainlink Data Feeds and Pyth Pro side by side: https://github.com/kaankacar/stellar-chainlink-demo/blob/main/docs/field-note/oracle-comparison.md

#### DIA Oracle
Cross-chain oracle with 20,000+ asset support.
- **Website**: https://diadata.org
- **Blog**: https://www.diadata.org/blog/post/soroban-stellar-oracle-dia/
- **Features**: VWAPIR methodology, custom feeds

#### Chainlink
Data Feeds and Data Streams live on Stellar (October 2026).
- **Docs**: https://docs.chain.link/data-feeds/stellar
- **Feed IDs**: https://docs.chain.link/data-feeds/price-feeds/addresses?network=stellar (select Stellar)
- **Proxy (mainnet)**: `CDQBHEUGLDHMSUHG4IH33RJBUTMNCZOT4JIAQR4WZFRDZW6DR6S32ZLZ`
- **Proxy (testnet)**: `CBUF6IADAWPWIDWRTHJNINKXHG2UTIQ6TU2F2HRAXWAI7OT3KJPKK6O4`
- **Interface**: not SEP-40. One proxy serves every feed; select a feed by its 32-byte `data_id`. `latest_round(data_id, decimals)` and `get_round(data_id, round_id, decimals)` return `Round { round_id, answer: I256, timestamp }`. Answers are stored at 18 decimals. `decimals` must be between `get_min_decimals(data_id)` and 18, so pass `18` or read the minimum first. Interface source: https://github.com/smartcontractkit/chainlink-stellar
- **Frozen feeds**: reads of a frozen feed panic with `Error(Contract, #109)` (`FeedFrozen`). Check `timestamp` against the feed's heartbeat too, since the proxy returns the last round however old it is.
- **Example**: BTC/USD `data_id` `01a0b4d920000332000000000000000000000000000000000000000000000000` (same on testnet and mainnet)
- **Data Streams**: pull model. Fetch a signed report from the Data Streams API, then verify it on chain with `verify(signed_report, sender)` on the Verifier contract. The on-chain Verifier has no allowlist; it only requires `sender` to authorize the call. API access needs a paid subscription; there is no free tier (https://docs.chain.link/data-streams/sign-up). Guide: https://docs.chain.link/data-streams/tutorials/stellar-onchain-report-verification
- **Data Streams Verifier (mainnet)**: `CAKA3NBYPC6OBEUEGNIYGNYG3ES2GPQK736B5SR7ASGUXRDAKXI2JCQI`
- **Data Streams Verifier (testnet)**: `CA7GVHWH4GRHE6GI7MHEKQZAOYO4GE7KRGSU3EOS3HYJRVLX3XEA4ONQ`
- **Examples**: Data Feeds and Data Streams read from a Soroban contract on testnet, with tests and scripts: https://github.com/kaankacar/stellar-chainlink-demo

#### Pyth Pro
Pull oracle (formerly Pyth Lazer) with sub-second prices, live on Stellar mainnet and testnet.
- **Guide**: https://docs.pyth.network/pro/use-prices-on-blockchain/stellar
- **Verifier (mainnet)**: `CACZ3GBAKUPIAFRILUFO27J5RUH5GJ2VSJ46LP6GJYSKGDRTQ5MS3HCH`
- **Verifier (testnet)**: `CAYFT5JE3UQTKT4Q6ZOZK4FXVYVT6RE3MFC7STA4UB6WAEGBT65MRU52`
- **Contract IDs and source**: https://github.com/pyth-network/pyth-lazer-public/tree/main/contracts/stellar
- **Flow**: fetch a signed update in the `leEcdsa` format from the Pyth Pro API, pass the bytes to your contract, and call `verify_update(Bytes)` on the verifier from inside your contract. Never trust a parsed update from the off-chain caller.
- **Rust crate**: `pyth-lazer-stellar-sdk` 0.4.0 (requires `soroban-sdk ^26.1`). `PythLazerClient::verify_update` verifies and parses in one call. `parse_payload` alone checks no signatures.
- **Freshness**: the verifier checks only that a currently trusted signer signed the update. It does not check price age or block replay. Request the `feedUpdateTimestamp` property and reject old or carried-forward feeds in your contract.
- **Access**: needs a Pyth Pro API key from a Pyth Terminal account: https://docs.pyth.network/pro/acquire-api-key. Check that your plan covers the feeds you need, such as XLM/USD.
- **Examples**: Pyth Pro prices verified and stored in a Soroban contract on testnet, with tests and scripts: https://github.com/kaankacar/stellar-pyth-pro-demo

#### RedStone
Push oracle with multi-source prices for majors, stablecoins, and tokenized assets.
- **Website**: https://www.redstone.finance
- **Docs**: https://docs.redstone.finance/docs/technical-reference/non-evm-chains/stellar/ (contract IDs: https://developers.stellar.org/docs/data/oracles/oracle-providers)
- **Interface**: one SEP-40 contract (`lastprice`, `price`, `prices`) for supported Stellar assets, plus per-asset MultiFeed contracts that read from a shared adapter
- **SEP-40 (mainnet)**: `CBMGLKUQZVSAIL5CPDDAWSUY7MAKXISHMOZEVLMBUWBMFGHRJSR4WYRF`
- **MultiFeed adapter**: mainnet `CA526Y2NQWGWVVQ7RFFPGAZMU66PSYJ3UC2MTVAV4ZU7OM5BOPHDXUSG`, testnet `CBIHT4HVRIT5OMVLSXZ44J2ZAXYBDDGOSCN3LTN2DOC6SWHDS5IP6BK3`
- **Updates**: on a 0.01 to 0.5 percent deviation or a heartbeat, depending on the feed. Most heartbeats are 12 or 24 hours; a few feeds update every few minutes or every 6 hours.
- **SDK**: Rust https://github.com/redstone-finance/rust-sdk
- **Integrations**: Blend, Templar, XOXNO

#### Band Protocol
Cross-chain data oracle on BandChain.
- **Website**: https://bandprotocol.com
- **Architecture**: Cosmos SDK-based, cross-chain

## Gaming & NFTs

#### Litemint
NFT marketplace and gaming platform.
- **GitHub**: https://github.com/litemint/litemint-soroban-contracts
- **Contracts**: Timed auctions, royalty payments
- **Features**: Open/sealed bids, ascending/descending price, buy-now

## Infrastructure

### Anchors & On/Off Ramps

#### Stellar Ramps
Suite of open standards for fiat-crypto bridges.
- **Docs**: https://stellar.org/use-cases/ramps
- **SEPs**: SEP-6, SEP-24, SEP-31 (deposits/withdrawals/cross-border)

#### Anchor Platform
SDF-maintained platform for building SEP-compliant anchors.
- **Docs**: https://developers.stellar.org/docs/learn/fundamentals/anchors
- **GitHub**: https://github.com/stellar/java-stellar-anchor-sdk

#### TroqPay
Global account for people and businesses, with balances in USDC on Stellar. Every account has its own Stellar address, so any Stellar app, wallet or exchange can send it USDC with no API key. Account holders add Brazilian reais by Pix and Mexican pesos by SPEI from accounts in their name, and the money arrives as USDC. The TroqPay API and TypeScript SDK pay out to bank accounts (Pix, SPEI, ACH, wire, SWIFT, SEPA) and to Stellar wallets. In production, the account owner approves each payout in the TroqPay app.
- **Website**: https://troqpay.com
- **Docs**: https://docs.troqpay.com
- **SDK**: https://github.com/troqpay/sdk (`npm install @troqpay/sdk`)
- **Testnet**: sandbox on Stellar testnet, see https://docs.troqpay.com/guides/quickstart
- **Use Case**: USDC on-ramp from BRL and MXN, USDC off-ramp to local bank accounts, supplier and team payouts

### Block Explorers

#### StellarExpert
Comprehensive network explorer with analytics.
- **Website**: https://stellar.expert
- **Features**: Transactions, accounts, assets, contracts

#### Stellar Lab
Developer tools and transaction builder.
- **Website**: https://lab.stellar.org

#### StellarChain
Alternative explorer with contract support.
- **Website**: https://stellarchain.io

### Disbursements

#### Stellar Disbursement Platform (SDP)
Bulk payment infrastructure for enterprises.
- **Docs**: https://developers.stellar.org/docs/category/use-the-stellar-disbursement-platform
- **GitHub**: https://github.com/stellar/stellar-disbursement-platform
- **Use Case**: Mass payments, aid distribution, payroll

### Escrow

#### Trustless Work
Escrow-as-a-Service platform for non-custodial stablecoin escrows.
- **Use Case**: Milestone-based payments, marketplace escrows, freelance platforms, grant disbursements
- **Website**: https://www.trustlesswork.com
- **Docs**: https://docs.trustlesswork.com
- **GitHub**: https://github.com/Trustless-Work
- **Agent Skill**: https://github.com/Trustless-Work/trustlesswork-skill
- **Features**: Single-release and multi-release escrows, role-based permissions, dispute resolution, REST API, React SDK, pre-built Blocks UI

## Example Repositories

### Official Examples

#### Soroban Examples
Official educational smart contract examples.
- **GitHub**: https://github.com/stellar/soroban-examples
- **Includes**: Tokens, atomic swaps, auth, events, liquidity pools, timelock, deployer, merkle distribution

#### Soroban Example dApp
Crowdfunding dApp with Next.js frontend.
- **GitHub**: https://github.com/stellar/soroban-example-dapp
- **Learning**: Full-stack contract development, Varial integration

### Community Examples

#### Soroban Guide (Xycloo)
Learning resources and example contracts.
- **GitHub**: https://github.com/xycloo/soroban-guide
- **Includes**: Events, rock-paper-scissors, vaults, Dutch auctions

#### Soroban Contracts (icolomina)
Governance and investment contract examples.
- **GitHub**: https://github.com/icolomina/soroban-contracts
- **Includes**: Ballot voting, investment contracts, multisig

#### Oracle Example
Publisher-subscriber oracle pattern.
- **GitHub**: https://github.com/FredericRezeau/soroban-oracle-example
- **Uses**: soroban-kit oracle module

#### OZ Stellar NFT
Simple NFT using OpenZeppelin.
- **GitHub**: https://github.com/jamesbachini/OZ-Stellar-NFT

## Cross-Chain

#### Axelar
Cross-chain gateway and Interchain Token Service for Stellar.
- **GitHub**: https://github.com/axelarnetwork/axelar-amplifier-stellar
- **Use Case**: Cross-chain messaging, token bridging, interoperability
- **Status**: Active development (verify latest activity before integrating)

#### Allbridge Core
Cross-chain stable swap bridge (Stellar is 10th supported chain).
- **Use Case**: Cross-chain stablecoin transfers (USDC between Stellar, Base, Arbitrum, etc.)
- **Features**: Automatic Stellar account activation, liquidity pools

#### LayerZero
Omnichain interoperability protocol with Stellar support.
- **Use Case**: Cross-chain messaging, token bridging (OFT/ONFT), dApp interoperability
- **Features**: OApp standard, Omni-Chain Fungible Tokens, native issuer minting/burning control

## Builder Teams & Companies

Notable teams shipping production-level code on Stellar. For a broader directory, see [Stellar Ecosystem][stellar-ecosystem-2].

| Team | Website | GitHub | X/Twitter | Notable Projects |
|------|---------|--------|-----------|-----------------|
| **Lightsail Network** | [lightsail.network][lightsail-network-2] | [lightsail-network][lightsail-network-3] | [@overcat_me][overcat-me] | Quasar RPC, Java/Python SDKs, Ledger app, validators |
| **PaltaLabs** | [paltalabs.io][paltalabs-io] | [paltalabs][paltalabs-2] | [@PaltaLabs][paltalabs-3] | Soroswap, DeFindex |
| **The Aha Company** | [theaha.co][theaha-co] | [theahaco][theahaco-2] | [@theahaco][theahaco-3] | Stellar Scaffold, Stellar Registry, Soroban CLI contributions |
| **OpenZeppelin** | [openzeppelin.com][openzeppelin-com] | [OpenZeppelin][openzeppelin-stellar-contracts] | [@OpenZeppelin][openzeppelin-2] | Contracts library, Relayer, Monitor, Security Detectors SDK |
| **Cheesecake Labs** | [cheesecakelabs.com][cheesecakelabs-com] | [CheesecakeLabs][cheesecakelabs-2] | [@CheesecakeLabs][cheesecakelabs-3] | Stellar Plus library |
| **Script3 / Blend Capital** | [script3.io][script3-io] | [script3][script3-2], [blend-capital][blend-capital-2] | [@script3official][script3official] | Blend Protocol |
| **Xycloo Labs** | [xycloo.com][xycloo-com] | [Xycloo][xycloo-2] | [@heytdep][heytdep-2] | Mercury indexer, Zephyr VM |
| **CoinFabrik** | [coinfabrik.com][coinfabrik-com] | [CoinFabrik][coinfabrik-2] | [@coinfabrik][coinfabrik-3] | Scout Soroban (static analysis) |
| **Creit Tech** | [creit.tech][creit-tech-2] | [Creit-Tech][creit-tech-3] | [@CreitTech_][creittech] | Stellar Wallets Kit, xBull, SorobanHub |
| **Ultra Stellar** | [ultrastellar.com][ultrastellar-com] | [lobstrco][lobstrco-2] | [@Lobstrco][lobstrco-3] | LOBSTR wallet, StellarExpert |
| **Trustless Work** | [trustlesswork.com][trustlesswork-com] | [Trustless-Work][trustless-work-2] | [@TrustlessWork][trustlesswork] | Escrow-as-a-Service platform |
| **Boundless** | [boundlessfi.xyz][boundlessfi-xyz] | [boundlessfi][boundlessfi-2] | [@boundless_fi][boundless-fi] | Hackathon, bounty, grant, and crowdfunding platform |
| **TroqPay** | [troqpay.com][troqpay-com] | [troqpay][troqpay-2] | [@troqpay][troqpay-3] | Global account API and TypeScript SDK: USDC on Stellar, payouts to local bank accounts |

## Project Directories

### Official Directories

#### Stellar Ecosystem Directory
The canonical, up-to-date project directory maintained by SDF.
- **Website**: https://stellar.org/ecosystem
- **Features**: Search by country, asset, category
- **Includes**: DeFi, wallets, anchors, on/off ramps, exchanges, infrastructure

#### SCF Project Tracker
All Stellar Community Fund–funded projects with status and milestones.
- **Website**: https://communityfund.stellar.org/projects

### Funding Programs

#### Stellar Community Fund (SCF)
Grants up to $150K per funding round.
- **Website**: https://communityfund.stellar.org
- **Funded**: 100+ projects across DeFi, NFT, GameFi, Web3

#### Soroban Audit Bank
Security audit funding for SCF projects.
- **Website**: https://stellar.org/grants-and-funding/soroban-audit-bank
- **Features**: Pre-negotiated audit rates, readiness checklist

### Hackathon & Bounty Platforms

#### Boundless
Platform for Stellar hackathons, bounties, grants, and crowdfunding. Builders find open programs and submit work. Organizers fund prizes into a Soroban escrow contract and winners are paid in USDC.
- **Website**: https://www.boundlessfi.xyz
- **Browse**: [Hackathons][hackathons-2], [Bounties][bounties-2], [Grants][grants-2]
- **Docs**: https://docs.boundlessfi.xyz
- **GitHub**: https://github.com/boundlessfi
- **Mainnet Escrow Contract**: `CCFVEGOQJEM47LRAJU2LHEK4KTL5VYN7AOGZ2HH2GNHAMXTILNMMJGQZ`
- **Features**: Built-in USDC wallet, application credits that keep spam out, regional chapters, testing quests, judge panels and scoring, milestone releases for crowdfunding, one reputation and leaderboard across every program

## Real-World Assets

### Major Issuers on Stellar
- **Franklin Templeton**: Regulated fund tokens
- **Ondo**: Tokenized real estate
- **RedSwan**: $100M commercial real estate
- **Centrifuge**: Yield-generating tokens
- **WisdomTree**: Asset-backed tokens

### Stablecoins
- **USDC** (Circle): Primary USD stablecoin
- **EURC** (Circle): EUR stablecoin
- **PYUSD** (PayPal): Verify current issuance and distribution details before launch planning

## Enterprise Integrations

Major companies building on Stellar:
- **PayPal**: PYUSD stablecoin
- **Visa**: Settlement infrastructure
- **Mastercard**: Payment rails
- **Wirex**: USDC/EURC settlement
- **U.S. Bank**: Custom stablecoin testing
- **PwC**: Stablecoin exploration

---

# Curated Resources

Curated documentation, SDK, tooling, and learning links. Companion to [SKILL.md][skill-md] (SEP/CAP standards routing); project/protocol catalog lives in [Stellar Ecosystem][stellar-ecosystem].


## Official Documentation

### Stellar Developer Docs
- [Stellar Documentation][stellar-documentation] - Primary documentation
- [Build Smart Contracts][build-smart-contracts] - smart contract guides
- [Build Apps][build-apps] - Client application guides
- [Tools & SDKs][tools-sdks] - Available tooling
- [Networks][networks-2] - Network configuration
- [Learn Fundamentals][learn-fundamentals] - Core concepts
- [Security Best Practices][security-best-practices]

### API References
- [Stellar RPC Methods][stellar-rpc-methods] - RPC API
- [Horizon API][horizon-api] - REST API (legacy-focused)
- [Oracle Providers][oracle-providers]

## SDKs

### Client SDKs (Application Development)
- [JavaScript SDK][javascript-sdk] - `@stellar/stellar-sdk`
- [Python SDK][python-sdk] - `stellar-sdk`
- [Java SDK][java-sdk] - `network.lightsail:stellar-sdk` (Lightsail Network)
- [Go SDK][go-sdk] - `txnbuild`, Horizon & RPC clients
- [Rust SDK (RPC Client)][rust-sdk-rpc-client]
- [SDK Documentation][sdk-documentation]

### Contract SDK (Rust)
- [Soroban Rust SDK][soroban-rust-sdk] - `soroban-sdk`
- [Soroban SDK Docs][soroban-sdk-docs] - Rust docs

## CLI Tools

### Stellar CLI
- [Stellar CLI Repository][stellar-cli-repository]
- [CLI Installation][cli-installation]
- [CLI Commands Reference][cli-commands-reference]

### Scaffold Stellar
- [Scaffold Stellar][scaffold-stellar] - Full-stack dApp scaffolding (contracts + React/Vite/TS frontend)
- [Scaffold Docs][scaffold-docs] - Official documentation
- [GitHub][github-2] - Open source (Apache 2.0)

### Quickstart (Local Development)
- [Quickstart Docker][quickstart-docker]
- [Quickstart Guide][quickstart-guide]

## Contract Libraries & Tools

### OpenZeppelin Stellar Contracts
- [OpenZeppelin Contracts][openzeppelin-stellar-contracts]
- [Documentation][documentation-2]
- [Contract Wizard][contract-wizard] - Generate contracts

### Smart Account SDKs
- [Smart Account Kit][smart-account-kit] - Smart wallet SDK using OpenZeppelin context rules + auth digest
- [Passkey Kit][passkey-kit] - Sibling smart wallet SDK using a flat multi-signer `Signatures` map
- [Super Peach][super-peach] - Smart wallet implementation example

### Developer Tools
- [Stellar Wallets Kit][stellar-wallets-kit] - Multi-wallet integration
- [OpenZeppelin Relayer][openzeppelin-relayer] - Fee-sponsored transactions

## Example Repositories

Official and community example repos are cataloged in [ecosystem.md][ecosystem-md]. See also [Stellar Repositories][stellar-repositories] for everything under the stellar org.

## Ecosystem Projects

For DeFi protocols, wallets, oracles, gaming/NFTs, cross-chain bridges, and builder teams, see [Stellar Ecosystem][stellar-ecosystem].

## Security

Vulnerability patterns, checklists, tooling (static analysis, formal verification, monitoring), the Audit Bank, and the Immunefi bounty programs are covered in [the smart contract security guide][well-known-agent-skills-smart-contracts-skill-md-3]. The [Security Tools catalog in ecosystem.md][security-tools-catalog-in-ecosystem-md] lists the tool links.

Additional resources not covered there:
- [HackerOne VDP][hackerone-vdp] - Web application vulnerabilities
- [Audited Projects List][audited-projects-list] - Public audit registry
- [Veridise Security Checklist][veridise-security-checklist] - smart-contract security checklist
- [CoinFabrik Audit Reports][coinfabrik-audit-reports]
- [Certora Security Reports][certora-security-reports] - Includes Stellar verifications

## Zero-Knowledge Proofs (Status-Sensitive)

For comprehensive ZK development guidance, see the [zk-proofs skill][zk-proofs-skill].

Always verify CAP status and network support before treating any ZK primitive as production-available.

### Protocol & Specifications
- [Protocol upgrades][protocol-upgrades] - Upgrade timeline and network context
- [CAP-0074][cap-0074-2] - BN254 host functions (G1 add/mul, pairing check) — Final, Protocol 25+
- [CAP-0075][cap-0075-2] - Poseidon/Poseidon2 permutation primitives — Final, Protocol 25+
- [CAP-0080][cap-0080-2] - BN254 G1 MSM, Fr arithmetic, on-curve checks — Implemented, Protocol 26+

### SDK Documentation
- [Soroban SDK BN254 module][soroban-sdk-bn254-module] - Verify availability in your pinned SDK version
- [Soroban SDK Crypto][soroban-sdk-crypto] - Full crypto module reference

### Proving Systems & Tooling
- [Noir Documentation][noir-documentation] - Aztec's ZK domain-specific language
- [RISC Zero][risc-zero] - General-purpose zkVM for Rust programs

### Example Contracts
- [Soroban Examples][soroban-examples] - Official examples (includes `groth16_verifier`, `privacy-pools`, `import_ark_bn254`)

## Testing

### Testing Guides
- [Definitive Guide to Testing Smart Contracts][definitive-guide-to-testing-smart-contracts] - Comprehensive overview
- [Fuzzing Guide][fuzzing-guide] - cargo-fuzz + SorobanArbitrary
- [Fuzzing Example Contract][fuzzing-example-contract]
- [Differential Testing][differential-testing] - Automatic test snapshots
- [Fork Testing][fork-testing] - Test against production state
- [Mutation Testing][mutation-testing] - cargo-mutants

### Local Development
- [Stellar Quickstart][quickstart-docker]
- [Docker Setup][quickstart-guide]

### Test Networks
- [Testnet Info][testnet-info]
- [Friendbot][friendbot-2] - Testnet faucet

## Data & Analytics

### Data Documentation Hub
- [Stellar Data Overview][stellar-data-overview] - Choose the right tool (APIs, indexers, analytics, oracles)
- [Indexer Directory][stellar-indexer-docs] - All supported indexers
- [RPC Provider Directory][rpc-provider-directory] - All RPC infrastructure providers

### Block Explorers
- [StellarExpert][stellarexpert-2] - Network explorer & analytics
- [StellarExpert API][stellarexpert-api] - Free REST API (no auth, CORS-enabled)
- [Stellar Lab][stellar-lab] - Developer tools
- [StellarChain][stellarchain-2] - Alternative explorer

### Data Indexers

Mercury, SubQuery, Goldsky, and Zephyr VM are cataloged with docs links in [ecosystem.md][ecosystem-md-2]. Full directory: [Indexer Directory][stellar-indexer-docs].

### Historical Data & Analytics
- [Hubble][hubble-2] - BigQuery dataset (updated every 30 min)
- [Galexie][galexie-2] - Data pipeline for building data lakes
- [Data Lake][data-lake] - Powers RPC Infinite Scroll (public via AWS Open Data)

## Infrastructure

Anchors, on/off ramps, and the Stellar Disbursement Platform are cataloged in [ecosystem.md][ecosystem-md-3]. See also the [Anchor Platform docs][anchor-platform-docs].

### RPC Providers
- [RPC Provider Directory][rpc-provider-directory] - Full list of providers
- [Quasar (Lightsail Network)][quasar-lightsail-network] - Stellar-native RPC, Archive RPC, hosted Galexie Data Lake
- [Blockdaemon][blockdaemon-2] - Enterprise RPC
- [Validation Cloud][validation-cloud] - Testnet & Mainnet
- [QuickNode][quicknode-2] - Testnet, Mainnet & Dedicated
- [Ankr][ankr-2] - Testnet & Mainnet
- [NOWNodes][nownodes-2] - All networks incl. Futurenet
- [GetBlock][getblock-2] - Testnet & Mainnet

## Protocol & Governance

### Stellar Protocol
- [Stellar Protocol Repo][stellar-protocol-repo]
- [CAPs][stellar-protocol-core] - Core Advancement Proposals
- [SEPs][stellar-protocol-ecosystem] - Stellar Ecosystem Proposals

### Key SEP Standards
- [SEP-0001][sep-0001-2] - stellar.toml
- [SEP-0008][sep-0008-2] - Regulated Assets (approval server)
- [SEP-0010][sep-0010-2] - Web Authentication
- [SEP-0024][sep-0024-2] - Hosted Deposit/Withdrawal
- [SEP-0030][sep-0030-2] - Account Recovery
- [SEP-0031][sep-0031-2] - Cross-Border Payments
- [SEP-0041][sep-0041-3] - Token Interface
- [SEP-0045][sep-0045-2] - Web Auth for Contract Accounts (Draft)
- [SEP-0046][sep-0046-2] - Contract Meta (Active)
- [SEP-0048][sep-0048-2] - Contract Interface Specification (Active)
- [SEP-0050][sep-0050-2] - Non-Fungible Tokens (Draft)
- [SEP-0056][sep-0056-2] - Tokenized Vault Standard (Draft, ERC-4626 equivalent)

### Network Upgrades
- [Protocol Upgrades][protocol-upgrades]
- [SDF Blog][sdf-blog]

## Project Directories & Funding

Directories (Stellar Ecosystem, SCF Project Tracker) and funding programs (SCF, Audit Bank) are cataloged in [ecosystem.md][ecosystem-md-4]. See also the [$100M Soroban Adoption Fund][100m-soroban-adoption-fund].

## Learning Resources

### Official Tutorials
- [Getting Started][getting-started]
- [Hello World Contract][hello-world-contract]
- [Deploy to Testnet][deploy-to-testnet]
- [TypeScript Bindings][typescript-bindings]
- [Passkey Prerequisites][passkey-prerequisites]

### Video Content
- [Stellar YouTube][stellar-youtube]
- [Learn Rust for Smart Contracts (DAO Series)][learn-rust-for-smart-contracts-dao-series]
- [Call Option Contract Walkthrough][call-option-contract-walkthrough]
- [Blend Protocol Tutorial][blend-protocol-tutorial]

### Developer Tools
- [Stella AI Bot][stella-ai-bot] - AI assistant for Stellar developer questions
- [Soroban Playground][soroban-playground] - Browser-based smart contract IDE ([GitHub][github-3])

### Blog Posts & Guides
- [Composability on Stellar][composability-on-stellar]
- [Testing Smart Contracts Guide][definitive-guide-to-testing-smart-contracts]
- [Sorobounty Spectacular Tutorials][sorobounty-spectacular-tutorials]
- [Learn Soroban 1-2-3 (Community Tools)][learn-soroban-1-2-3-community-tools]
- [SCF Infrastructure Recap][scf-infrastructure-recap]
- [Native vs Soroban Tokens][native-vs-soroban-tokens]
- [57Blocks Integration Testing][57blocks-integration-testing]

## Stablecoins on Stellar

### Major Stablecoins
- [USDC on Stellar][usdc-on-stellar] - Circle
- [EURC on Stellar][eurc-on-stellar] - Circle
- PYUSD (PayPal) - Verify current issuer/distribution details before integration

### Asset Discovery
- [StellarExpert Asset Directory][stellarexpert-asset-directory]

## Community

### Developer Resources
- [Stellar Developers Discord][stellar-developers-discord]
- [Stellar Stack Exchange][stellar-stack-exchange]
- [GitHub Discussions][github-discussions]

### Key People to Follow

Builders and contributors actively shaping the Stellar ecosystem:

| Name | GitHub | X/Twitter | Focus |
|------|--------|-----------|-------|
| Tyler van der Hoeven | [kalepail][kalepail-2] | [@kalepail][kalepail-3] | SDF DevRel, Smart Account Kit, Passkey Kit, Launchtube |
| Leigh McCulloch | [leighmcculloch][leighmcculloch-2] | [@___leigh___][link] | SDF core engineer, Stellar CLI, Soroban SDK |
| James Bachini | [jamesbachini][jamesbachini-2] | [@james_bachini][james-bachini] | SDF Dev in Residence, Soroban Playground, tutorials |
| Elliot Voris | [ElliotFriend][elliotfriend-2] | [@ElliotFriend][elliotfriend-3] | SDF DevRel, community education |
| Carsten Jacobsen | [carstenjacobsen][carstenjacobsen-2] | — | SDF, weekly dev meetings, Soroban examples |
| Esteban Iglesias | [esteblock][esteblock-2] | [@esteblock_dev][esteblock-dev] | PaltaLabs, Soroswap, DeFindex |
| Markus Paulson-Luna | [markuspluna][markuspluna-2] | [@script3official][script3official] | Script3, Blend Protocol |
| Alexander Mootz | [mootz12][mootz12-2] | — | Script3, Blend contracts |
| Tommaso | [heytdep][heytdep-3] | [@heytdep][heytdep-2] | Xycloo Labs, Mercury indexer, ZephyrVM |
| OrbitLens | [orbitlens][orbitlens-2] | [@orbitlens][orbitlens-3] | Reflector oracle, StellarExpert, Albedo |
| Frederic Rezeau | [FredericRezeau][fredericrezeau-2] | [@FredericRezeau][fredericrezeau-3] | Litemint, soroban-kit, gaming |
| Jun Luo (Overcat) | [overcat][overcat-2] | [@overcat_me][overcat-me] | Lightsail Network, Quasar RPC, Java/Python SDKs, Ledger app |
| Jay Geng | [jayz22][jayz22-2] | — | SDF, Soroban SDK, confidential tokens |
| Chad Ostrowski | [chadoh][chadoh-2] | [@chadoh][chadoh-3] | Aha Labs CEO, Scaffold Stellar, Soroban CLI |
| Willem Wyndham | [willemneal][willemneal-2] | [@willemneal][willemneal-3] | Aha Labs co-founder, Scaffold Stellar, JS contract client |

### Builder Teams & Companies
See the [Builder Teams table in ecosystem.md][builder-teams-table-in-ecosystem-md] for teams shipping production code on Stellar, with GitHub orgs, websites, and Twitter handles.

### Foundation
- [Stellar Development Foundation][stellar-development-foundation]
- [Foundation Roadmap][foundation-roadmap]
- [Ecosystem Blog][ecosystem-blog]

[stellar-ecosystem]: #stellar-ecosystem
[curated-resources]: #curated-resources
[stellar-protocol-ecosystem]: https://github.com/stellar/stellar-protocol/tree/master/ecosystem
[stellar-protocol-core]: https://github.com/stellar/stellar-protocol/tree/master/core
[sep-0041-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0041.md
[sep-0046-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0046.md
[sep-0048-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0048.md
[sep-0049-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0049.md
[sep-0050-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0050.md
[sep-0055-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0055.md
[sep-0056-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0056.md
[sep-0057-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0057.md
[sep-0008-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0008.md
[sep-0010-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0010.md
[sep-0023-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0023.md
[sep-0001-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0001.md
[sep-0006-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0006.md
[sep-0024-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0024.md
[sep-0031-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0031.md
[sep-0012-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0012.md
[cap-0046-2]: https://github.com/stellar/stellar-protocol/blob/master/core/cap-0046.md
[cap-0051-2]: https://github.com/stellar/stellar-protocol/blob/master/core/cap-0051.md
[cap-0053-2]: https://github.com/stellar/stellar-protocol/blob/master/core/cap-0053.md
[cap-0058-2]: https://github.com/stellar/stellar-protocol/blob/master/core/cap-0058.md
[cap-0059-2]: https://github.com/stellar/stellar-protocol/blob/master/core/cap-0059.md
[cap-0067-2]: https://github.com/stellar/stellar-protocol/blob/master/core/cap-0067.md
[cap-0074-2]: https://github.com/stellar/stellar-protocol/blob/master/core/cap-0074.md
[cap-0075-2]: https://github.com/stellar/stellar-protocol/blob/master/core/cap-0075.md
[cap-0079-2]: https://github.com/stellar/stellar-protocol/blob/master/core/cap-0079.md
[cap-0080-2]: https://github.com/stellar/stellar-protocol/blob/master/core/cap-0080.md
[well-known-agent-skills-smart-contracts-skill-md]: /.well-known/agent-skills/smart-contracts/skill.md
[well-known-agent-skills-smart-contracts-skill-md-2]: /.well-known/agent-skills/smart-contracts/skill.md#development-patterns
[well-known-agent-skills-data-skill-md]: /.well-known/agent-skills/data/skill.md
[well-known-agent-skills-smart-contracts-skill-md-3]: /.well-known/agent-skills/smart-contracts/skill.md#security
[skill-md]: #standards-ecosystem-and-resources
[stellar-ecosystem-2]: https://stellar.org/ecosystem
[scf-projects]: https://communityfund.stellar.org/projects
[stellar-on-defillama]: https://defillama.com/chain/stellar
[llms-txt]: https://docs.k2lend.com/llms.txt
[llms-full-txt]: https://docs.k2lend.com/llms-full.txt
[docs-k2lend-com-contracts]: https://docs.k2lend.com/contracts
[skills-xoxno-lending-skill-md]: https://raw.githubusercontent.com/XOXNO/rs-lending-xlm/main/skills/xoxno-lending/SKILL.md
[overview-2]: https://xoxno.com/docs/stellar-lending/overview
[llms-txt-2]: https://xoxno.com/llms.txt
[app-integration]: https://xoxno.com/docs/stellar-lending/dev/wallet-integration
[integrator-api]: https://xoxno.com/docs/stellar-lending/dev/integrator-api
[contract-sdk]: https://xoxno.com/docs/stellar-lending/dev/contract-sdk
[api-xoxno-com]: https://api.xoxno.com/
[stellar-swap-xoxno-com]: https://stellar-swap.xoxno.com/
[crates-io]: https://crates.io/crates/xoxno-contract-sdk
[mit-2]: https://github.com/XOXNO/xoxno-contract-sdk/blob/main/LICENSE
[polyform-noncommercial-1-0-0]: https://github.com/XOXNO/rs-lending-xlm/blob/main/LICENSE
[addresses-md]: https://github.com/XOXNO/rs-lending-xlm/blob/main/skills/xoxno-lending/addresses.md
[xoxno-swap-aggregator-skill-md]: https://raw.githubusercontent.com/XOXNO/rs-lending-xlm/main/skills/xoxno-swap-aggregator/SKILL.md
[openapi-2]: https://stellar-swap.xoxno.com/api-docs/openapi.json
[xoxno-sdk-js]: https://github.com/XOXNO/sdk-js
[dapp-walletconnect-md]: /.well-known/agent-skills/dapp/skill.md#walletconnect-on-stellar
[dapp-walletconnect-md-2]: /.well-known/agent-skills/dapp/skill.md#wallet-accept-walletconnect-pay
[openzeppelin-stellar-contracts]: https://github.com/OpenZeppelin/stellar-contracts
[passkey-kit-demo-pages-dev]: https://passkey-kit-demo.pages.dev
[super-peach]: https://github.com/kalepail/superpeach
[stellar-indexer-docs]: https://developers.stellar.org/docs/data/indexers
[the-smart-contract-security-guide]: /.well-known/agent-skills/smart-contracts/skill.md#tooling
[scout-soroban]: https://github.com/CoinFabrik/scout-soroban
[examples-2]: https://github.com/CoinFabrik/scout-soroban-examples
[security-detectors-sdk]: https://github.com/OpenZeppelin/soroban-security-detectors-sdk
[certora-sunbeam-prover]: https://docs.certora.com/en/latest/docs/sunbeam/index.html
[blend-v1-report]: https://www.certora.com/reports/blend-smart-contract-verification-report
[komet-2]: https://docs.runtimeverification.com/komet
[reports-2]: https://github.com/runtimeverification/publications
[soroban-security-portal]: https://sorobansecurity.com
[lightsail-network-2]: https://lightsail.network
[lightsail-network-3]: https://github.com/lightsail-network
[overcat-me]: https://x.com/overcat_me
[paltalabs-io]: https://paltalabs.io
[paltalabs-2]: https://github.com/paltalabs
[paltalabs-3]: https://x.com/PaltaLabs
[theaha-co]: https://theaha.co
[theahaco-2]: https://github.com/theahaco
[theahaco-3]: https://x.com/theahaco
[openzeppelin-com]: https://www.openzeppelin.com/networks/stellar
[openzeppelin-2]: https://x.com/OpenZeppelin
[cheesecakelabs-com]: https://cheesecakelabs.com
[cheesecakelabs-2]: https://github.com/CheesecakeLabs
[cheesecakelabs-3]: https://x.com/CheesecakeLabs
[script3-io]: https://script3.io
[script3-2]: https://github.com/script3
[blend-capital-2]: https://github.com/blend-capital
[script3official]: https://x.com/script3official
[xycloo-com]: https://xycloo.com
[xycloo-2]: https://github.com/Xycloo
[heytdep-2]: https://x.com/heytdep
[coinfabrik-com]: https://www.coinfabrik.com
[coinfabrik-2]: https://github.com/CoinFabrik
[coinfabrik-3]: https://x.com/coinfabrik
[creit-tech-2]: https://creit.tech
[creit-tech-3]: https://github.com/Creit-Tech
[creittech]: https://x.com/CreitTech_
[ultrastellar-com]: https://ultrastellar.com
[lobstrco-2]: https://github.com/lobstrco
[lobstrco-3]: https://x.com/Lobstrco
[trustlesswork-com]: https://www.trustlesswork.com
[trustless-work-2]: https://github.com/Trustless-Work
[trustlesswork]: https://x.com/TrustlessWork
[boundlessfi-xyz]: https://www.boundlessfi.xyz
[boundlessfi-2]: https://github.com/boundlessfi
[boundless-fi]: https://x.com/boundless_fi
[troqpay-com]: https://troqpay.com
[troqpay-2]: https://github.com/troqpay
[troqpay-3]: https://x.com/troqpay
[hackathons-2]: https://www.boundlessfi.xyz/hackathons
[bounties-2]: https://www.boundlessfi.xyz/bounties
[grants-2]: https://www.boundlessfi.xyz/grants
[stellar-documentation]: https://developers.stellar.org/docs
[build-smart-contracts]: https://developers.stellar.org/docs/build/smart-contracts
[build-apps]: https://developers.stellar.org/docs/build/apps
[tools-sdks]: https://developers.stellar.org/docs/tools
[networks-2]: https://developers.stellar.org/docs/networks
[learn-fundamentals]: https://developers.stellar.org/docs/learn/fundamentals
[security-best-practices]: https://developers.stellar.org/docs/build/security-docs
[stellar-rpc-methods]: https://developers.stellar.org/docs/data/apis/rpc/api-reference/methods
[horizon-api]: https://developers.stellar.org/docs/data/apis/horizon/api-reference
[oracle-providers]: https://developers.stellar.org/docs/data/oracles/oracle-providers
[javascript-sdk]: https://github.com/stellar/js-stellar-sdk
[python-sdk]: https://github.com/StellarCN/py-stellar-base
[java-sdk]: https://github.com/lightsail-network/java-stellar-sdk
[go-sdk]: https://github.com/stellar/go-stellar-sdk
[rust-sdk-rpc-client]: https://github.com/stellar/rs-stellar-rpc-client
[sdk-documentation]: https://developers.stellar.org/docs/tools/sdks/client-sdks
[soroban-rust-sdk]: https://github.com/stellar/rs-soroban-sdk
[soroban-sdk-docs]: https://docs.rs/soroban-sdk/latest/soroban_sdk/
[stellar-cli-repository]: https://github.com/stellar/stellar-cli
[cli-installation]: https://developers.stellar.org/docs/tools/stellar-cli
[cli-commands-reference]: https://developers.stellar.org/docs/tools/stellar-cli/stellar-cli-commands
[scaffold-stellar]: https://scaffoldstellar.org
[scaffold-docs]: https://developers.stellar.org/docs/tools/scaffold-stellar
[github-2]: https://github.com/theahaco/scaffold-stellar
[quickstart-docker]: https://github.com/stellar/quickstart
[quickstart-guide]: https://developers.stellar.org/docs/tools/quickstart
[documentation-2]: https://developers.stellar.org/docs/tools/openzeppelin-contracts
[contract-wizard]: https://wizard.openzeppelin.com/stellar
[smart-account-kit]: https://github.com/stellar/smart-account-kit
[passkey-kit]: https://github.com/stellar/passkey-kit
[stellar-wallets-kit]: https://github.com/Creit-Tech/Stellar-Wallets-Kit
[openzeppelin-relayer]: https://docs.openzeppelin.com/relayer
[ecosystem-md]: #example-repositories
[stellar-repositories]: https://github.com/orgs/stellar/repositories
[security-tools-catalog-in-ecosystem-md]: #security-tools
[hackerone-vdp]: https://stellar.org/grants-and-funding/bug-bounty
[audited-projects-list]: https://stellar.org/audit-bank/projects
[veridise-security-checklist]: https://veridise.com/blog/audit-insights/building-on-stellar-soroban-grab-this-security-checklist-to-avoid-vulnerabilities/
[coinfabrik-audit-reports]: https://www.coinfabrik.com/smart-contract-audit-reports/
[certora-security-reports]: https://github.com/Certora/SecurityReports
[zk-proofs-skill]: /.well-known/agent-skills/zk-proofs/skill.md
[protocol-upgrades]: https://stellar.org/protocol-upgrades
[soroban-sdk-bn254-module]: https://docs.rs/soroban-sdk/latest/soroban_sdk/crypto/bn254/
[soroban-sdk-crypto]: https://docs.rs/soroban-sdk/latest/soroban_sdk/crypto/
[noir-documentation]: https://noir-lang.org/docs/
[risc-zero]: https://dev.risczero.com/
[soroban-examples]: https://github.com/stellar/soroban-examples
[definitive-guide-to-testing-smart-contracts]: https://stellar.org/blog/developers/the-definitive-guide-to-testing-smart-contracts-on-stellar
[fuzzing-guide]: https://developers.stellar.org/docs/build/guides/testing/fuzzing
[fuzzing-example-contract]: https://developers.stellar.org/docs/build/smart-contracts/example-contracts/fuzzing
[differential-testing]: https://developers.stellar.org/docs/build/guides/testing/differential-tests-with-test-snapshots
[fork-testing]: https://developers.stellar.org/docs/build/guides/testing/fork-testing
[mutation-testing]: https://developers.stellar.org/docs/build/guides/testing/mutation-testing
[testnet-info]: https://developers.stellar.org/docs/networks/testnet
[friendbot-2]: https://friendbot.stellar.org
[stellar-data-overview]: https://developers.stellar.org/docs/data
[rpc-provider-directory]: https://developers.stellar.org/docs/data/apis/rpc/providers
[stellarexpert-2]: https://stellar.expert
[stellarexpert-api]: https://stellar.expert/openapi.html
[stellar-lab]: https://lab.stellar.org
[stellarchain-2]: https://stellarchain.io
[ecosystem-md-2]: #data-indexing
[hubble-2]: https://developers.stellar.org/docs/data/analytics/hubble
[galexie-2]: https://developers.stellar.org/docs/data/indexers/build-your-own/galexie
[data-lake]: https://developers.stellar.org/docs/data/apis/rpc/admin-guide/data-lake-integration
[ecosystem-md-3]: #infrastructure
[anchor-platform-docs]: https://developers.stellar.org/docs/category/anchor-platform
[quasar-lightsail-network]: https://quasar.lightsail.network
[blockdaemon-2]: https://www.blockdaemon.com/soroban
[validation-cloud]: https://www.validationcloud.io
[quicknode-2]: https://www.quicknode.com
[ankr-2]: https://www.ankr.com
[nownodes-2]: https://nownodes.io
[getblock-2]: https://getblock.io
[stellar-protocol-repo]: https://github.com/stellar/stellar-protocol
[sep-0030-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0030.md
[sep-0041-3]: https://developers.stellar.org/docs/tokens/token-interface
[sep-0045-2]: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0045.md
[sdf-blog]: https://stellar.org/blog
[ecosystem-md-4]: #project-directories
[100m-soroban-adoption-fund]: https://stellar.org/soroban
[getting-started]: https://developers.stellar.org/docs/build/smart-contracts/getting-started
[hello-world-contract]: https://developers.stellar.org/docs/build/smart-contracts/getting-started/hello-world
[deploy-to-testnet]: https://developers.stellar.org/docs/build/smart-contracts/getting-started/deploy-to-testnet
[typescript-bindings]: https://developers.stellar.org/docs/build/apps/guestbook/bindings
[passkey-prerequisites]: https://developers.stellar.org/docs/build/apps/guestbook/passkeys-prerequisites
[stellar-youtube]: https://www.youtube.com/@StellarDevelopmentFoundation
[learn-rust-for-smart-contracts-dao-series]: https://www.youtube.com/watch?v=VeQM5N-0DrI
[call-option-contract-walkthrough]: https://www.youtube.com/watch?v=Z8FHVllP_D0
[blend-protocol-tutorial]: https://www.youtube.com/watch?v=58j0QkXKiDU
[stella-ai-bot]: https://developers.stellar.org/docs/tools/developer-tools
[soroban-playground]: https://soropg.com
[github-3]: https://github.com/jamesbachini/Soroban-Playground
[composability-on-stellar]: https://stellar.org/blog/developers/composability-on-stellar-from-concept-to-reality
[sorobounty-spectacular-tutorials]: https://stellar.org/blog/developers/sorobounty-spectacular-dapp-tutorials
[learn-soroban-1-2-3-community-tools]: https://stellar.org/blog/developers/learn-soroban-as-easy-as-1-2-3-with-community-made-tooling
[scf-infrastructure-recap]: https://stellar.org/blog/ecosystem/stellar-community-fund-recap-soroban-infrastructure
[native-vs-soroban-tokens]: https://cheesecakelabs.com/blog/native-tokens-vs-soroban-tokens/
[57blocks-integration-testing]: https://57blocks.com/blog/soroban-integration-testing-best-practices
[usdc-on-stellar]: https://www.circle.com/usdc/stellar
[eurc-on-stellar]: https://www.circle.com/en/eurc
[stellarexpert-asset-directory]: https://stellar.expert/explorer/public/asset
[stellar-developers-discord]: https://discord.gg/stellardev
[stellar-stack-exchange]: https://stellar.stackexchange.com
[github-discussions]: https://github.com/stellar/stellar-protocol/discussions
[kalepail-2]: https://github.com/kalepail
[kalepail-3]: https://x.com/kalepail
[leighmcculloch-2]: https://github.com/leighmcculloch
[link]: https://x.com/___leigh___
[jamesbachini-2]: https://github.com/jamesbachini
[james-bachini]: https://x.com/james_bachini
[elliotfriend-2]: https://github.com/ElliotFriend
[elliotfriend-3]: https://x.com/ElliotFriend
[carstenjacobsen-2]: https://github.com/carstenjacobsen
[esteblock-2]: https://github.com/esteblock
[esteblock-dev]: https://x.com/esteblock_dev
[markuspluna-2]: https://github.com/markuspluna
[mootz12-2]: https://github.com/mootz12
[heytdep-3]: https://github.com/heytdep
[orbitlens-2]: https://github.com/orbitlens
[orbitlens-3]: https://x.com/orbitlens
[fredericrezeau-2]: https://github.com/FredericRezeau
[fredericrezeau-3]: https://x.com/FredericRezeau
[overcat-2]: https://github.com/overcat
[jayz22-2]: https://github.com/jayz22
[chadoh-2]: https://github.com/chadoh
[chadoh-3]: https://x.com/chadoh
[willemneal-2]: https://github.com/willemneal
[willemneal-3]: https://x.com/willemneal
[builder-teams-table-in-ecosystem-md]: #builder-teams--companies
[stellar-development-foundation]: https://stellar.org/foundation
[foundation-roadmap]: https://stellar.org/foundation/roadmap
[ecosystem-blog]: https://stellar.org/blog/ecosystem
