---
name: VPN Builder
repoUrl: https://github.com/NikiTea/vpn-builder
projectType: real-app
category: tools
stack: javascript
description: Set up a personal VPN in four steps and connect a compatible phone with a QR code.
summary: VPN Builder guides you through setup without coding or renting a server. The desktop app is free. Cloudflare and Gcore accounts, permission under their terms and available quotas are required.
platforms:
  - windows
  - macos
  - linux
licenses:
  - mit
links:
  github: https://github.com/NikiTea/vpn-builder
  docs: https://github.com/NikiTea/vpn-builder/blob/main/README.en.md
  download: https://github.com/NikiTea/vpn-builder/releases/latest
tags:
  - cloudflare-pages
  - electron
  - typescript
  - proxy
  - sing-box
bestFor:
  - Setting up a personal proxy without renting a VPS.
  - Studying how an Electron app separates cloud credentials across profiles.
whyListed:
  - A single wizard connects deployment, CDN configuration and subscription export.
  - The source includes tests for profile switching and restoring the system proxy.
caveats:
  - Young project (first release December 2026), proposed as an exception to the 50-star guideline because it shows how to isolate browser sessions and deployment state across accounts in one desktop app.
  - The setup screens use Russian labels. Cloudflare’s terms prohibit providing VPN or similar proxy services without written permission.
  - The default proxy only covers apps that use it. Optional TUN routing depends on your settings. The macOS downloads are unsigned.
seo:
  title: "VPN Builder: Personal VPN Setup"
  description: VPN Builder guides VPN setup on Windows, macOS and Linux. This open source app has Russian setup screens and requires two provider accounts.
  index: false
addedAt: 2026-12-21
submittedBy: NikiTea
---

## What it does

VPN Builder guides you from Cloudflare sign-in to a subscription you can import on a phone. It creates a Pages project and a KV namespace, deploys BPB Worker Panel and offers manual or API-assisted setup for Gcore CDN. You can scan the resulting QR code in a compatible client. Keep that code private because it contains your subscription link.

## Install

Choose a file from [GitHub Releases](https://github.com/NikiTea/vpn-builder/releases/latest). Windows users can run the portable executable or use the installer. On macOS, choose the disk image for Intel or Apple Silicon. Linux packages include AppImage, deb and rpm. Check both providers’ plans, quotas and permissions before creating resources. Read [Cloudflare’s terms](https://www.cloudflare.com/terms/) before setup.

## Compared with

A standalone proxy client usually starts with an existing subscription. VPN Builder also handles the deployment that produces it. Its built-in system proxy works only for applications that respect the operating system’s proxy settings. When you switch profiles, the local proxy stops but the remote project stays online. The Electron and React source shows how each profile keeps its own browser session and Wrangler configuration.
