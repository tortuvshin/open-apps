---
name: VPN Builder
repoUrl: https://github.com/NikiTea/vpn-builder
projectType: real-app
category: tools
stack: javascript
description: A desktop wizard for deploying BPB Worker Panel to Cloudflare Pages and setting up a local proxy.
summary: VPN Builder creates a Pages project and KV namespace in your Cloudflare account. It guides you through Gcore CDN setup and produces a subscription QR code for use on a second device.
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
  - The interface is in Russian and requires accounts with Cloudflare and Gcore.
  - The system proxy does not handle every connection, and the macOS downloads are unsigned.
seo:
  title: "VPN Builder: Cloudflare Proxy Setup"
  description: VPN Builder sets up a Cloudflare proxy on Windows, macOS and Linux. It is open source under the MIT license and has a Russian interface.
  index: false
addedAt: 2026-12-21
submittedBy: NikiTea
---

## What it does

VPN Builder guides you from Cloudflare sign-in to a subscription you can import on a phone. It creates a Pages project and a KV namespace, deploys BPB Worker Panel and offers manual or API-assisted setup for Gcore CDN. You can scan the resulting QR code in a compatible client. Keep that code private because it contains your subscription link.

## Install

Choose a file from [GitHub Releases](https://github.com/NikiTea/vpn-builder/releases/latest). Windows users can run the portable executable or use the installer. On macOS, choose the disk image for Intel or Apple Silicon. Linux packages include AppImage, deb and rpm. Check both providers’ limits before creating resources.

## Compared with

A standalone proxy client usually starts with an existing subscription. VPN Builder also handles the deployment that produces it. Its built-in system proxy works only for applications that respect the operating system’s proxy settings. When you switch profiles, the local proxy stops but the remote project stays online. The Electron and React source shows how each profile keeps its own browser session and Wrangler configuration.
