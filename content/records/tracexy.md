---
submittedBy: LocNguyenHuu
name: Tracexy
repoUrl: https://github.com/RockxyApp/Tracexy
projectType: real-app
category: developer-tools
stack: macos
summary: A Mac app for capturing live network traffic and digging into PCAP and PCAPNG files —
  sessions, protocols, processes and flows — without uploading anything. It is a native Swift app
  that needs macOS 14 or later.
description: A Mac app that captures live network traffic and opens PCAP files for analysis, all
  locally.
sourceDescription: Native, local-first network intelligence for macOS—capture live traffic, inspect
  PCAP/PCAPNG files, and investigate sessions, protocols, processes, flows, and packet evidence.
platforms:
  - macos
licenses:
  - agpl-3.0
links:
  github: https://github.com/RockxyApp/Tracexy
  website: https://rockxy.io/tracexy
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/RockxyApp/Tracexy/releases
      verified: false
tags:
  - libpcap
  - network-analysis
  - network-monitoring
  - packet-capture
  - pcap
  - pcapng
  - privacy
  - security
bestFor:
  - Capturing and investigating network traffic locally on macOS
  - Reviewing PCAP and PCAPNG files without uploading capture data
whyListed:
  - Provides a native Swift codebase for studying packet capture, protocol decoding, and session
    analysis.
caveats:
  - Young project (first release July 2026), with core analysis features still being added from release to release.
  - Requires macOS 14 or later.
  - No TLS or QUIC decryption, and no deep HTTP/2, HTTP/3 or WebSocket decoding.
seo:
  title: "Tracexy: Network Traffic Analyzer for Mac"
  description: Tracexy is a young, open-source Mac app for capturing live network traffic and
    inspecting PCAP and PCAPNG files locally. Needs macOS 14; no TLS decryption.
addedAt: 2026-08-27
updatedAt: 2026-12-03
source:
  type: submit
  provider: github
  owner: RockxyApp
  repo: Tracexy
  url: https://github.com/RockxyApp/Tracexy
curation:
  reviewed: false
  labels: []
  lenses: []
visibility: keep
---

Tracexy captures network traffic on your Mac, or opens saved PCAP and PCAPNG files, and groups the frames into sessions instead of leaving you with an endless packet list. For each conversation you see which process talked to which host, the protocols involved, how much data moved and when, with decoded layers and raw hex one click away when the bytes are the answer. Separate Projects keep investigations, captures and filters apart, and missing evidence is shown as unknown rather than guessed.

You download a DMG from GitHub Releases; it needs macOS 14 or later, and recent releases have come every few weeks. A read-only command line can stream frame tables, and a local MCP tool lets an AI client read capture history for a Project you grant. Captures stay on the Mac unless you export them, and the app collects no analytics.

It comes from the team behind Rockxy but does a different job: Rockxy intercepts and changes HTTPS traffic, while Tracexy observes passively and does not decrypt TLS. Next to Wireshark it offers fewer protocol decoders in exchange for a native macOS interface and a session-first view, and it can import Wireshark colouring rules.
