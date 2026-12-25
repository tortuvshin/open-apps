---
name: "Nuttle"
repoUrl: https://github.com/shiyue1250/nuttle
category: productivity
stack: rust
description: "Desktop app that keeps the posts, group chats, video transcripts, email and files you go through in one local library, runs tasks on it with citations to the original quotes, and serves it to Claude Code, Codex or any AI over MCP."
platforms:
  - macos
  - windows
  - desktop
tags:
  - local-first
  - mcp-server
  - ai-agents
  - claude-code
licenses:
  - agpl-3
links:
  website: https://nuttle.dev/en/
whyListed:
  - "Captures posts with their full reply trees, group chats, video transcripts, email and local files into one searchable library on your computer."
  - "Outputs cite the exact quote, post or chat line; a quote that cannot be matched is dropped."
  - "Built-in MCP server, so Claude Code, Codex or other AI tools can search the same library."
bestFor:
  - "People who want an AI to work from what they have actually read and discussed rather than generic web results."
caveats:
  - "Young project (first open source release December 2026), listed as an exception to the 50-star guideline because it saves full reply threads, group chats and video transcripts as you go through them and links every answer back to the original text."
  - "The macOS build needs Apple silicon, and the Windows build is 64-bit only."
seo:
  title: "Nuttle: Open Source Local Reading Library"
  description: "Nuttle keeps the posts, chats and files you read in a local library on macOS and Windows that AI tools can search. Open source under the AGPL-3.0 License."
  index: false
addedAt: 2026-12-19
submittedBy: shiyue1250
---

Nuttle is a Rust desktop app (macOS and Windows, with a companion phone app) that gathers what you read and discuss across platforms into one local, searchable library. It sends no extra requests to those sites and never scrolls for you. A built-in Bot breaks a request into a checklist, works through it against the library and your own logged-in Chrome, and links each conclusion back to its source. The core app needs no login. Disclosure: submitted by the author.
