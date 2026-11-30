---
name: ALTA Closing & 1099-S CLI
repoUrl: https://github.com/hanzili/alta-closing-proration-1099s-cli
projectType: real-app
category: finance
stack: javascript
summary: A zero-dependency offline Node.js CLI for real estate investors, closing coordinators, paralegals, and CPAs that computes double-entry ALTA Buyer/Seller settlement statements ($0.00 escrow proof), 50-state plus DC statutory transfer taxes, multi-convention closing prorations, and IRS Form 1099-S / IRC 121 / 1031 boot worksheets locally on your machine.
description: Offline Node.js CLI for ALTA settlement statements, 50-state transfer taxes, closing prorations, and IRS Form 1099-S worksheets.
platforms:
  - linux
  - macos
  - windows
licenses:
  - mit
links:
  github: https://github.com/hanzili/alta-closing-proration-1099s-cli
  website: https://closing.hanzilla.co
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases (v1.0.0)
      platform: linux
      url: https://github.com/hanzili/alta-closing-proration-1099s-cli/releases/latest
tags:
  - cli
  - local-first
  - accounting
  - open-source
bestFor:
  - Auditing Buyer and Seller ALTA closing statements offline with exact integer-cent escrow trust tie-out.
  - Calculating Actual/365, Actual/366, and 30/360 property tax, HOA, and rent prorations across all 50 US states and DC.
  - Reviewing IRC Section 121 primary residence exclusions, unrecaptured Section 1250 depreciation guards, and Section 1031 exchange boot.
whyListed:
  - Complete, zero-dependency MIT-licensed command-line application covering end-to-end real estate closing arithmetic with 29 automated tests.
  - Enforces exact integer-cent double-entry escrow proofs (`Total Escrow Inflows === Total Escrow Outflows` to $0.00) and supports `--fail-on-unbalanced` CI checks.
  - Keeps sensitive HUD/ALTA deal numbers, loan payoffs, and tax basis figures completely offline on the user's machine.
caveats:
  - Command-line only (Node.js >= 18 required); the companion browser workbench at closing.hanzilla.co is hosted separately.
  - County and municipal surtaxes outside state statutory transfer tax defaults must be overridden via flags or JSON inputs.
submittedBy: hanzili
seo:
  title: ALTA Closing CLI – Open Source Settlement & 1099-S Tool
  description: Offline Node.js CLI for double-entry ALTA Buyer/Seller settlement statements, 50-state transfer taxes, prorations, Form 1099-S, and IRC 1031 boot.
addedAt: 2026-11-30
---

## Why it's listed

ALTA Closing & 1099-S CLI (`alta-closing`) is a standalone, zero-dependency Node.js command-line application built for real estate closing coordinators, investors, paralegals, and CPAs who want reproducible settlement math without uploading client contracts or tax basis worksheets to a cloud service.

Unlike simple web calculators that rely on floating-point arithmetic, the tool runs all ledgers in integer cents and proves double-entry escrow conservation (`Total Escrow Inflows === Total Escrow Outflows` with `$0.00` variance), including odd-cent 50/50 title splits, post-NAR buyer-paid broker commissions, short-sale seller deficits, and buyer refunds. Four subcommands (`settle`, `prorate`, `transfer-tax`, and `1099s`) output Markdown tables, structured JSON, or CSV, with 29 automated tests verifying statutory 50-state plus DC transfer taxes, `Actual/365` / `Actual/366` / `30/360` prorations, and the IRC Section 121(d)(6) unrecaptured Section 1250 depreciation recapture guard.
