---
name: Sumlator CLI
repoUrl: https://github.com/tqpqpqp/sumlator-cli
category: developer-tools
stack: javascript
description: Zero-dependency Node.js CLI for passive web tech stack search, DNS/TLS/DMARC security audits, and backlink lookups.
platforms:
  - linux
  - macos
  - windows
tags:
  - cli
  - security
  - dns
  - web-intelligence
licenses:
  - mit
links:
  website: https://sumlator.com/developers
whyListed:
  - Runs directly on Node.js with zero third-party runtime dependencies and requires no API key or account signup.
  - Supports single-domain lookups, reverse IP and DNS pivots, HTTP security header grading, and formula-safe CSV or JSON output.
bestFor:
  - Developers and security engineers inspecting live domain posture, tech stacks, and backlinks from the terminal or CI pipelines.
caveats:
  - Small community project (first release December 2026).
  - Queries the free public Sumlator API over HTTPS, so live internet access is required for lookups.
seo:
  title: "Sumlator CLI: Web Stack & Security Audit"
  description: "Sumlator CLI queries web tech stacks, HTTP headers, DNS, DMARC, and backlinks from the terminal with zero signup. Open source under the MIT License."
  index: false
addedAt: 2027-01-01
submittedBy: tqpqpqp
---

## What it does

Sumlator CLI is a zero-dependency Node.js command-line application for inspecting live website infrastructure without registering for an API key. It fetches detected technology stacks, HTTP response headers, security header grades, DNS and email authentication posture (SPF and DMARC), reverse IP pivots, and Common Crawl backlink metrics, outputting structured JSON or CSV.

## Why it is worth studying

The codebase stays small and readable by using built-in Node.js APIs instead of pulling in a deep dependency tree, while pairing clean argument parsing with CWE-1236 formula-safe CSV serialization and unit tests.

Website: https://sumlator.com/developers
