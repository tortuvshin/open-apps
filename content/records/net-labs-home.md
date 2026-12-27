---
name: Net Labs Home
repoUrl: https://github.com/limburatorul/netlabs-home
category: tools
stack: dotnet
description: Self-hosted DNS filter that blocks ads, trackers and chosen services for every device on a home network.
platforms:
  - linux
  - windows
  - macos
  - web
licenses:
  - gpl-3.0
links:
  github: https://github.com/limburatorul/netlabs-home
  website: https://protagonistlabs.app/netlabs-home/
tags:
  - self-hosted
  - privacy
  - dns
  - ad-blocking
  - parental-controls
bestFor:
  - Homes that want one filter for phones, TVs and consoles, with nothing installed on them
  - Parents who want blocked services, hours and safe search for the children's devices
whyListed:
  - Services such as YouTube or TikTok are switched off by name, for the whole home or for one profile.
  - The query log says which device asked for a name, whether it was blocked, and why.
caveats:
  - Young project (first release November 2026), listed as an exception to the 50-star guideline because it is a complete DNS server with regular releases, packages and a Docker image.
  - It filters names, not traffic, so a program that connects by address or uses another DNS server goes around it.
  - The page comes in eleven languages, translated by machine and not yet checked by people who speak them.
seo:
  index: false
  title: "Net Labs Home: Self-Hosted DNS Filter"
  description: Net Labs Home is a free DNS filter for every device at home, on Linux, Docker, Windows or macOS. Open source under the GPL, with no account needed.
addedAt: 2026-12-27
submittedBy: limburatorul
---

## What it does

Net Labs Home answers the DNS queries of a home network. Names on the filter
lists, and the services you switch off, get no answer, so ads and trackers are
blocked on devices where nothing can be installed. A profile gives a set of
devices its own blocked services, hours without internet and safe search. A
child can ask for a blocked site, and the answer is given on the dashboard.

Queries that pass go upstream over DNS over HTTPS or DNS over TLS, or are
resolved from the root servers with no provider in between. A DHCP server is
included for routers that do not let you change their DNS server.

## Install

On Debian, Ubuntu, Mint, Fedora and Arch, one script adds the package
repository and starts the service, on x86 or ARM, including a Raspberry Pi 3 or
newer. There is also a Docker image, a Windows installer and a macOS archive.
Set the password at once: until one is set, anyone on the network can.

## Compared with

It reads the same rule syntax as AdGuard Home, and imports the lists, rules,
blocked services and device names from its settings file.
