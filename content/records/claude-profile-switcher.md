---
name: Claude Profile Switcher
repoUrl: https://github.com/Piwqust/claude-switcher
category: tools
description: Unofficial Windows app that keeps several Claude Desktop accounts signed in at once, each in its own window.
platforms:
  - windows
  - desktop
licenses:
  - mit
links:
  website: https://claude-switcher.angleford.co
tags:
  - claude-desktop
  - multi-account
  - account-switcher
  - claude-code
  - cpp
distribution:
  channels:
    - type: github-releases
      platform: windows
      label: GitHub Releases
      url: https://github.com/Piwqust/claude-switcher/releases/latest
bestFor:
  - People who use a personal and a work Claude account on the same Windows PC.
  - Choosing which account the claude command in Claude Code uses, without logging in again.
whyListed:
  - Claude Desktop holds one sign-in at a time; the switcher starts it with a separate data folder for each account, so several accounts stay signed in side by side.
  - Each account card shows how much of the 5-hour and 7-day usage limits that account has used.
  - It is one small native C++ program with no .NET or Electron, and the main account keeps its usual install, updates and links.
caveats:
  - Young project (first release October 2026), listed as an exception to the 50-star guideline because it fills a gap in Claude Desktop, which holds one sign-in at a time, with one small native program.
  - Unofficial and not affiliated with Anthropic; using several accounts is subject to Anthropic's terms.
  - Setting a default Claude Code account reads that account's saved access token and checks the account with Anthropic.
  - Windows only, and the exe is not code-signed, so SmartScreen asks on the first start.
seo:
  index: false
  title: "Claude Profile Switcher: Multiple Accounts"
  description: Claude Profile Switcher is an unofficial Windows app that keeps several Claude Desktop accounts signed in at once. Open source under the MIT License.
addedAt: 2026-12-20
submittedBy: Piwqust
---

## What it does

Claude Desktop holds one sign-in at a time. Claude Profile Switcher gives each extra account its own window with its own sign-in, chats and settings, and all of them can be open together. Ctrl+Alt+C opens the picker from any app, and Ctrl+Alt+1 to 9 opens an account directly. It waits in the tray, can start with Windows and open your usual accounts, and each card shows how much of that account's usage limits is used. One account can be set for Claude Code, so the claude command uses it without another login. It works by starting Claude Desktop with a separate data folder for each account; your main account starts the usual way and is not touched.

## Install

Download the x64 or ARM64 exe from GitHub Releases and run it: it installs itself without administrator rights and offers its own updates later. It needs Windows 10 or 11 and Claude Desktop. Building from source needs Visual Studio 2022 with the C++ desktop workload.

## Compared with

[AppDuo](/apps/appduo/) clones Mac apps so work and personal accounts keep separate data. Claude Profile Switcher does that job for Claude Desktop on Windows. It is a C++ rewrite of [Claude Code Desktop Switcher](https://github.com/PriyanshuGeTRekT/Claude-Code-Desktop-Switcher), a PowerShell script, and uses the same profile folders.
