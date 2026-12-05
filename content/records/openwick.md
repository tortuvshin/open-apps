---
name: OpenWick
repoUrl: https://github.com/openwickhq/OpenWick
category: finance
stack: javascript
description: Desktop charting app for stocks, indices, crypto and forex in six markets, with a screener, alerts and a trade journal, keeping your data on your computer.
platforms:
  - windows
  - macos
  - linux
  - desktop
licenses:
  - mit
tags:
  - stock-charts
  - technical-analysis
  - trading-journal
  - stock-screener
  - local-first
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/openwickhq/OpenWick/releases/latest
    - type: website
      label: Website
      url: https://openwick.netlify.app/download
bestFor:
  - Traders and investors who chart stocks or crypto every day and want the charts, screener and journal in one app without an account.
  - Reviewing past trades on their charts after importing a broker's trade file.
whyListed:
  - Covers stocks and indices in the US, UK, Germany, Japan, Hong Kong and India, plus crypto and forex, with 92 indicators, 25 drawing tools and up to 16 charts at once.
  - The trade journal matches a broker's buys and sells into trades, shows each one on its chart and works out win rate, expectancy and drawdown.
  - Watchlists, drawings, alerts and trades are kept as plain files in a folder on your computer; there is no account and no OpenWick server.
caveats:
  - Young project (first release November 2026), listed as an exception to the 50-star guideline because it ships tested installers for Windows, macOS and Linux and has had a release every few days since.
  - Prices come from free public sources; crypto is live, but stock prices can be delayed by up to about 20 minutes on some exchanges.
  - The installers are not code-signed yet, so Windows and macOS ask once whether you trust them.
  - It is not a broker and places no real orders, and alerts only run while the app is open.
seo:
  index: false
  title: "OpenWick: Open Source Stock Charting App"
  description: OpenWick is an open-source charting app for stocks, crypto and forex on Windows, macOS and Linux. Free with no account; stock prices can be delayed.
addedAt: 2026-12-05
submittedBy: Shawebit
---

## What it does

OpenWick charts stocks, indices, crypto and forex on any timeframe, with 92 indicators, 25 drawing tools, bar replay and a strategy tester. A screener, a heatmap of each market and a page for every company with its financials help find what to chart. Alerts fire on price, indicators or trend lines, as a pop-up or a message to Discord, Slack or Telegram. The trade journal reads trade files from brokers such as Interactive Brokers, Schwab, Binance and Coinbase, and shows each trade on its chart with its statistics. Custom indicators and strategies are written in JavaScript.

## Install

Download the installer for Windows (.exe), macOS (.dmg for Apple silicon or Intel) or Linux (AppImage or .deb) from the latest release. It needs no admin rights and updates itself. The journal can be tried in the browser first at https://openwick.netlify.app/demo/.

## Compared with

[MarketMonk](/apps/marketmonk/) tracks a stock portfolio from your trades; OpenWick is built around charting and technical analysis, with the journal as one part of it.
