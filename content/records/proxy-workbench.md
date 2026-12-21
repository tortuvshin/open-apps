---
name: Proxy Workbench
repoUrl: https://github.com/DavidVoitenko/proxy-workbench
projectType: real-app
category: tools
summary: A desktop app, CLI and local API that collects HTTP, HTTPS and SOCKS proxies from over 100 public
  lists or your own file, checks each one with a real request to the site you choose and serves the
  working ones on one rotating local port. It also exports Clash, sing-box, PAC, proxychains, TXT, CSV
  and JSON.
description: Finds proxies that actually open your target site and serves them through one rotating local address.
platforms:
  - windows
  - macos
  - linux
  - desktop
licenses:
  - mit
links:
  github: https://github.com/DavidVoitenko/proxy-workbench
  website: https://davidvoitenko.github.io/proxy-workbench/
distribution:
  channels:
    - type: github-releases
      label: Windows installer, macOS DMG, Linux wheel
      url: https://github.com/DavidVoitenko/proxy-workbench/releases/latest
      verified: false
    - type: self-host
      label: Docker image (amd64, arm64)
      url: https://github.com/DavidVoitenko/proxy-workbench/blob/main/docs/docker.md
      verified: false
tags:
  - proxy-checker
  - rotating-proxy
  - socks5
  - web-scraping
  - clash
  - sing-box
  - mcp
bestFor:
  - Getting a short list of free proxies that really open one specific site, without writing code.
  - Giving scrapers, browsers, n8n or AI agents one local proxy address that rotates and replaces dead proxies.
  - Checking your own or purchased proxies against your own sites and comparing them.
whyListed:
  - It checks the site you care about (status code, page text or JSON fields) instead of only testing whether a port answers, and records why each failed proxy failed (DNS, TLS, 403, 429, captcha).
  - One local port serves HTTP and SOCKS5, with per-connection rotation, sticky sessions and filters such as country written into the proxy username.
  - Same core in a desktop app with a simple four-tab mode, a CLI, a REST API, a Docker image and an MCP server, in 12 interface languages.
caveats:
  - Young project (first release September 2026), developed mostly by one author.
  - Windows and macOS builds have no publisher signature; the project asks you to check SHA-256 before opening them.
  - Free public proxies are unreliable and untrusted. The app blocks banking, email and sign-in sites through the public pool, but you should not send private data through such proxies.
addedAt: 2026-12-21
submittedBy: DavidVoitenko
---
## What it does

Proxy Workbench collects candidate proxies from 106 public lists (or your own TXT, CSV, JSON, Clash or sing-box file), drops dead ones with a quick TCP pre-check, then sends a real request through each survivor to the site you name and keeps only the ones that return the expected answer. Results show latency, country, anonymity and the reason for every failure, and can be re-checked on a schedule.

Working proxies are served on `127.0.0.1:8899` for HTTP and SOCKS5 at once, with a new upstream per connection and automatic retry on the next one. You can also export them for Clash or sing-box clients, as a PAC file or proxychains config, or read them from the local API.

## Install

Download the Windows installer or macOS DMG from the releases page, or install the Python wheel on Linux (Python 3.11+). A Docker Compose setup runs the checker, API and gateway without a GUI.

## Compared with

Most proxy checkers only report whether a proxy answers. Proxy Workbench tests your actual target and then keeps serving the working proxies, so it covers the step after the check as well.
