---
name: Proxy Workbench
repoUrl: https://github.com/DavidVoitenko/proxy-workbench
projectType: real-app
category: tools
summary: A free VPN and free proxies in one app. It finds the servers itself, checks them on your device and keeps the ones that work now.
description: A free VPN and free proxies in one app that finds the servers itself and keeps the ones that work now.
platforms:
  - windows
  - macos
  - linux
  - android
  - desktop
licenses:
  - agpl-3.0
  - gpl-3.0
links:
  github: https://github.com/DavidVoitenko/proxy-workbench
  website: https://davidvoitenko.github.io/proxy-workbench/
distribution:
  channels:
    - type: github-releases
      label: Windows installer, macOS DMG, Linux AppImage, Android APK
      url: https://github.com/DavidVoitenko/proxy-workbench/releases/latest
      verified: false
    - type: self-host
      label: Docker image (amd64, arm64)
      url: https://github.com/DavidVoitenko/proxy-workbench/blob/main/docs/automation/docker.md
      verified: false
tags:
  - vpn
  - free-proxy
  - rotating-proxy
  - socks5
  - web-scraping
  - mihomo
  - mcp
seo:
  title: "Proxy Workbench: Free VPN and Free Proxies"
  description: "Proxy Workbench finds free VPN servers and proxies and keeps the ones that work. Open source under AGPL-3.0, for Windows, macOS, Linux and Android."
  index: false
bestFor:
  - Opening a site that does not load, with one Connect button and no account.
  - Getting a short list of free proxies that really open one specific site, without writing code.
  - Giving scrapers, browsers, n8n or AI agents one local proxy address where dead proxies are replaced.
whyListed:
  - The VPN has no fixed servers of its own. It keeps picking new ones from many public lists, tests them on your device and moves to another when one goes silent.
  - Proxies are checked against the site you name, not only for an open port, and copied with one button.
  - One core runs as a desktop app, a CLI, a REST API, a Docker image and an MCP server, and the interface comes in 12 languages.
caveats:
  - Young project (first release September 2026), listed as an exception to the 50-star guideline because it joins a free VPN and a free proxy finder in one app with a full interface on four systems.
  - The free servers are run by other people, not by the project, so speed and countries change during the day.
  - Windows and macOS builds have no publisher signature yet, so the system warns on first start; the release page lists checksums.
addedAt: 2026-12-21
submittedBy: DavidVoitenko
---
## What it does

Free servers and proxies are posted in public lists all the time, but most of them never answer. Proxy Workbench collects them, tests each one from your own computer or phone and keeps the ones that work now.

For browsing there is one Connect button. The app picks a server that really opens pages, turns the VPN on and switches when that server stops answering. You can also choose the country.

For scripts and programs you type a site, press Find and copy the proxies that open it. Or you give the program one local address for HTTP and SOCKS5, and the app replaces dead proxies behind it.

## Install

Take the Windows installer, macOS DMG, Linux AppImage or Android APK from the releases page. Android 10 or later is needed, and a separate file is there for TVs and older phones. The Docker image runs the search, the API and the local gateway without a window.

## Compared with

Usual free VPN apps depend on the servers of one company. Proxy checkers test a list that you bring yourself. Proxy Workbench finds the list, tests it and then keeps you connected through what works.
