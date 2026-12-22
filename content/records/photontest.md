---
name: PhotonTest
repoUrl: https://github.com/photon-research/photontest
category: finance
stack: rust
description: PhotonTest is a local portfolio backtester with a Rust engine and a browser interface for reviewing orders, trades and costs.
platforms:
  - linux
  - macos
  - windows
licenses:
  - mit
links:
  website: https://photonresearch.dev/photontest
tags:
  - portfolio-backtesting
  - systematic-trading
  - local-first
whyListed:
  - Runs strategies together in an account that applies shared cash and position limits.
  - Opens PhotonDesk locally to review what the engine ordered and filled.
bestFor:
  - Systematic traders who want to inspect how several strategies interact in one account.
caveats:
  - Young project (first public release December 2026), proposed as an exception to the 50-star guideline because PhotonDesk gives a runnable desktop workflow for inspecting shared cash and fills across strategies.
  - RealTest-style script support has documented gaps.
  - Automated broker execution uses the separately licensed PhotonLive Pro add-on.
seo:
  title: "PhotonTest: Open Source Backtester"
  description: PhotonTest is an MIT-licensed desktop backtester for Windows, macOS and Linux. It runs several strategies in one account and shows costs in PhotonDesk.
  index: false
addedAt: 2026-12-22
submittedBy: photonresearchhq
---

## What it does

PhotonTest tests several rules in one account. It tracks cash, position limits and trading costs while it runs, so overlapping orders compete for the same resources. Rules can be written in Python or a RealTest-style script. The Rust engine runs the backtest, and the local PhotonDesk app opens in a browser to show the orders, trades and account history.

## Install

The [public quickstart](https://github.com/photon-research/photontest#quick-start) gives steps for Windows, Linux and macOS. Run the included sample first to see the full workflow. Bring your own historical data for further tests, or use a documented connector and check the coverage for the instruments and dates you need.

## Compared with

A single-strategy tester is enough to see the trade list for one rule. PhotonTest is useful when the question is what happens after that rule shares cash and position limits with another. Imported scripts can depend on features the engine handles differently. Check the compatibility report and compare the trade lists on a short period before relying on a migration.
