---
name: Donut Browser
repoUrl: https://github.com/donutbrowser/donutbrowser
category: tools
stack: tauri
description: Anti-detect browser for macOS, Windows and Linux that gives each account its own profile, fingerprint, cookies and proxy or VPN.
platforms:
  - macos
  - windows
  - linux
  - desktop
licenses:
  - agpl-3.0
links:
  github: https://github.com/donutbrowser/donutbrowser
  website: https://donutbrowser.com
tags:
  - privacy
  - anti-detect-browser
  - browser-fingerprinting
  - multi-account
  - proxy
  - local-first
bestFor:
  - People who keep several accounts or identities apart on one computer
  - Anyone who wants browser profiles kept on their own disk, not in a vendor's cloud
whyListed:
  - Unlimited local profiles are free, with no account and no telemetry.
  - Each profile has its own proxy or VPN, from SOCKS5 to WireGuard and VLESS, with DNS on the same route.
  - Before each launch it checks that the timezone and language of the exit IP match the fingerprint.
caveats:
  - The Wayfern engine that sets the fingerprints is a proprietary Chromium fork that ships as a binary.
  - macOS builds are for Apple Silicon only.
  - Cloud backups, team sharing and automation are on paid plans.
seo:
  title: "Donut Browser: Private Anti-Detect Browser"
  description: Donut Browser gives each account its own browser profile on macOS, Windows and Linux, free for local profiles and open source under the AGPL-3.0 license.
addedAt: 2026-12-24
submittedBy: zhom
---

## What it does

Donut Browser puts each account in its own browser profile. Each profile
has its own fingerprint, cookies, storage, extensions and proxy or VPN, so
websites see a different device for each one. Profiles stay on your disk:
the app needs no account and sends no telemetry. A profile can be locked
with a password or live only in RAM.

It supports HTTP, SOCKS5, Shadowsocks, WireGuard, AmneziaWG, VLESS, VMess,
Trojan and Hysteria2, sends DNS through the same exit and blocks WebRTC
leaks. Sync is optional and end-to-end encrypted, and the sync server can
be self-hosted with Docker.

## Install

The releases page has a DMG for Apple Silicon Macs (also
`brew install --cask donut`), an installer and a portable ZIP for Windows,
and deb, rpm and AppImage packages for Linux, with Flatpak and Snap on x64.

## Licence

The desktop app, its local REST API and the sync server are AGPL-3.0. The
Wayfern engine, a Chromium fork that sets the fingerprints in the engine
itself, is proprietary and ships as a binary. Local profiles are free and
unlimited. Paid plans add cloud backups, team sharing and automation.
