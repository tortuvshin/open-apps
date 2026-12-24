---
name: Crawler
repoUrl: https://github.com/YaroslavKupriyanov/Crawler
projectType: real-app
category: developer-tools
stack: macos
description: Code recon for AI coding agents. One call returns a folder map, a method with every call site, or an exact line range. MCP server and CLI for macOS.
sourceDescription: Code recon for AI agents
platforms:
  - macos
licenses:
  - gpl-3.0
links:
  github: https://github.com/YaroslavKupriyanov/Crawler
  website: https://gitlab.com/YKupriyanov/Crawler
distribution:
  channels:
    - type: other
      label: GitLab releases (signed and notarized binary for Apple Silicon)
      url: https://gitlab.com/YKupriyanov/Crawler/-/releases
tags:
  - mcp-server
  - ai-coding-agent
  - cli
  - local-first
whyListed:
  - One read-only MCP tool replaces a grep plus opening every matching file, with 9 to 14 times less text to read in the project's own benchmark.
  - The benchmark is in the repository, so the numbers can be repeated on any codebase.
  - Works from Claude Code, Codex, Cursor or a plain terminal, and nothing leaves the Mac.
bestFor:
  - Developers who run coding agents on large repositories and pay for every token the agent reads.
  - People who want to study a native C++20 indexer with a small MCP server on top.
caveats:
  - Young project (first release December 2026), listed as an exception to the 50-star guideline because its benchmark ships in the repository and can be repeated on any codebase, and the prebuilt binary is signed and notarized by Apple.
  - The prebuilt binary is for macOS 11 or later on Apple Silicon only.
  - Main development and releases are on GitLab. The GitHub repository is a mirror.
  - The license is GPLv3 with added Section 7 attribution terms, so GitHub shows it as Other.
seo:
  index: false
  title: "Crawler MCP: Code Recon for AI Agents"
  description: "Crawler MCP gives AI coding agents a folder map, a method with its call sites or exact lines on Apple Silicon Macs. Open source, with Homebrew install."
addedAt: 2026-12-24
submittedBy: YaroslavKupriyanov
---

## What it does

Crawler answers the questions a coding agent usually asks with a grep and a pile of file reads. Point it at a folder and it returns a map of classes and functions with line numbers. Ask for a method and it returns the body with every place it is called. Ask for a line range and it returns only those lines.

## Good to know

Install it with Homebrew from the project's tap or build it from source, then add it to an agent with one line of MCP config. The server exposes a single read-only tool. Disclosure: this record was submitted by the author.
