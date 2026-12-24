---
name: V2pn
repoUrl: https://github.com/Piwqust/V2pn
category: tools
stack: dotnet
description: VPN and proxy client for Windows and macOS, built on v2rayN, that connects to the servers and subscriptions your VPN provider gives you.
platforms:
  - windows
  - macos
  - desktop
licenses:
  - gpl-3.0
links:
  website: https://v2pn.angleford.co/en/
tags:
  - vpn
  - proxy-client
  - v2rayn
  - xray
  - sing-box
  - split-tunneling
  - kill-switch
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/Piwqust/V2pn/releases/latest
    - type: website
      label: Website
      url: https://v2pn.angleford.co/en/download/
bestFor:
  - People who already have a VPN subscription or a server of their own and want one window to pick a country and connect.
  - v2rayN users who want a simpler window over the same servers, subscriptions and cores.
  - Studying a C# and Avalonia fork that keeps the upstream code in place so v2rayN's updates still merge.
whyListed:
  - It runs v2rayN with the Xray, sing-box and mihomo cores, so servers and subscriptions that work in v2rayN work here, and it can move a v2rayN setup over in one step.
  - The status turns green only after a real connection check, and when a server stops answering it moves to a working one in the same country and says so.
  - Routing presets decide which sites and programs go direct and which go through the server, with a kill switch that is off by default.
caveats:
  - Young project (first release November 2026), listed as an exception to the 50-star guideline because it ships installers for Windows and macOS, updates itself with signed packages and keeps v2rayN's connection code.
  - It does not sell or provide servers; you need a subscription link from a VPN provider or a server of your own.
  - The routing presets are made with users in Russia in mind, such as sending Russian banks and .ru sites direct.
  - The installers are not code-signed, and the macOS build is newer and less tested than the Windows one.
seo:
  index: false
  title: "V2pn: VPN Client for Windows and macOS"
  description: V2pn is a VPN client for Windows and macOS built on v2rayN, open source under the GPL-3.0. It needs a VPN subscription or a server of your own.
addedAt: 2026-12-20
submittedBy: Piwqust
---

## What it does

V2pn connects to the servers a VPN provider gives you over VLESS, VMess, Trojan, Shadowsocks, Hysteria2, TUIC or WireGuard. Inside it runs v2rayN with the Xray, sing-box and mihomo cores; on top it is one window where you pick a country, choose Proxy or VPN mode and press Connect. Servers are grouped by country with live ping, and subscriptions show the traffic left and the plan's end date. Presets decide what goes through the server: Russian sites direct, only blocked sites, or everything. Single sites and programs can be sent their own way. A kill switch, a blocking bypass and a command-line tool with an MCP server for AI assistants are all off until you turn them on.

## Install

On Windows, run the one-line PowerShell install from the README, or download the setup or the portable ZIP from GitHub Releases; no administrator rights are needed. On macOS, run the install script or open the DMG for Apple silicon or Intel. If v2rayN is on the computer, V2pn offers to move its servers and settings. Building from source needs the .NET 10 SDK.

## Compared with

[VPN Bypass](/apps/vpn-bypass/) decides which traffic uses a VPN you already run on a Mac. V2pn is the VPN client itself, for Windows and macOS, with its own routing for sites and programs.
