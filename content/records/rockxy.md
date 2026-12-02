---
submittedBy: LocNguyenHuu
name: Rockxy
repoUrl: https://github.com/RockxyApp/Rockxy
projectType: real-app
category: developer-tools
stack: macos
summary: A native Mac debugging proxy for developers who need to see and change the HTTP and HTTPS
  traffic of their apps. It intercepts HTTPS, inspects API, WebSocket and GraphQL calls and mocks
  responses, written in Swift.
description: A Mac app that captures and inspects HTTP and HTTPS traffic so developers can debug and
  mock API calls.
sourceDescription: Open-source native macOS HTTP debugging proxy — intercept HTTPS, inspect APIs,
  mock responses, debug WebSocket & GraphQL. Community-driven. For developers, by developers.
platforms:
  - macos
licenses:
  - agpl-3.0
links:
  github: https://github.com/RockxyApp/Rockxy
  website: https://rockxy.io
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/RockxyApp/Rockxy/releases
      verified: false
tags:
  - api-debugging
  - graphql
  - http-proxy
  - https-inspection
  - mock-api
  - network-debugging
  - websocket
bestFor:
  - Debugging HTTP and HTTPS traffic during macOS and iOS development
  - Inspecting API, WebSocket, and GraphQL exchanges
whyListed:
  - Demonstrates a native Swift proxy with traffic interception, inspection, and response mocking.
caveats:
  - HTTPS inspection requires installing and trusting a local root certificate.
  - Source code is AGPL-3.0, while official signed downloads use a separate binary EULA.
  - Official builds run in a free Community mode, and some capabilities are paid Pro features.
relations:
  - type: alternative-to
    to: charles-proxy
    evidence:
      type: repo-topic
      url: https://github.com/RockxyApp/Rockxy
      quote: charles-proxy-alternative
      checkedAt: 2026-09-22
  - type: alternative-to
    to: proxyman
    evidence:
      type: repo-topic
      url: https://github.com/RockxyApp/Rockxy
      quote: proxyman-alternative
      checkedAt: 2026-09-22
seo:
  title: "Rockxy: HTTP Debugging Proxy for Mac"
  description: Rockxy is a native macOS debugging proxy for inspecting HTTPS, API, WebSocket and
    GraphQL traffic, with free builds on GitHub Releases. AGPL-3.0.
addedAt: 2026-08-27
updatedAt: 2026-12-02
source:
  type: submit
  provider: github
  owner: RockxyApp
  repo: Rockxy
  url: https://github.com/RockxyApp/Rockxy
curation:
  reviewed: false
  labels: []
  lenses: []
visibility: keep
---

Rockxy sits between your apps and the network so you can see the HTTP, HTTPS, WebSocket and GraphQL requests made by a Mac app, a command-line tool or an iOS device. On first launch it creates a root certificate kept in your Keychain, and you choose which hosts to decrypt; certificate-pinned hosts pass through untouched. From there you can filter by process, host or status, pause a request on a breakpoint and edit it, serve a local file instead of a live response, point a host at staging, throttle to a slow network, or edit and replay any request.

You download a signed DMG from GitHub Releases, and new versions arrive every few weeks. Official builds run in a free Community mode and can unlock paid Pro features; you can also build the AGPL source yourself in Xcode.

It covers much of the ground of Proxyman and Charles Proxy as a native SwiftUI and AppKit app with no Electron layer. Recent releases lean towards AI work: Rockxy labels model API calls, can analyse selected requests with a local Ollama model, and runs a local MCP server so Claude Code or Claude Desktop can read captured traffic.
