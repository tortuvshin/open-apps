---
name: Gitika
repoUrl: https://github.com/pantafive/gitika
category: developer-tools
stack: go
description: Menu bar app for macOS that shows the GitHub and GitLab notifications that still need you and wakes coding agents on GitHub pull request events.
platforms:
  - macos
licenses:
  - mit
tags:
  - github-notifications
  - gitlab
  - menu-bar
  - mcp-server
  - wails
  - svelte
links:
  website: https://gitika.app
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/pantafive/gitika/releases/latest
bestFor:
  - People who review and answer pull requests across several GitHub and GitLab accounts.
  - Claude Code and Codex users whose agents wait for reviews and checks on GitHub.
whyListed:
  - Ordered rules decide which events notify, which stay in the event list and which are hidden.
  - A local MCP server lets Claude Code and Codex watch a GitHub pull request and continue when a review, a comment or a failed check arrives.
caveats:
  - Young project (first release December 2026), listed as an exception to the 50-star guideline because it ships signed, notarized macOS builds on a frequent release schedule and covers GitHub and GitLab in one menu bar list.
  - Maintained by one developer.
  - Requires macOS 13.3 or later.
  - Coding agents can watch GitHub only.
seo:
  index: false
  title: "Gitika: GitHub and GitLab Notifications"
  description: "Gitika shows the GitHub and GitLab notifications that still need you in the macOS menu bar. Open source under the MIT License, macOS 13.3 or later."
addedAt: 2026-12-25
updatedAt: 2026-12-25
submittedBy: pantafive
---

## What it does

Gitika collects GitHub notifications and GitLab to-dos from several accounts and keeps a short list of what needs an answer now, such as a review request, requested changes or failed CI. Claude Code and Codex sessions can watch the GitHub pull request they work on, and Gitika wakes an idle session when something happens there.

## Install

Download the latest build from GitHub Releases, or install it with Homebrew: `brew install --cask pantafive/tap/gitika`. After you sign in to a GitHub or GitLab account, the list opens from the menu bar.

## Who it is for

Developers who follow many repositories or run coding agents on pull requests. The repository is an example of a Wails v3 menu bar app with a Go backend and a Svelte 5 frontend.
