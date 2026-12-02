---
name: Terax
repoUrl: https://github.com/crynta/terax-ai
category: developer-tools
stack: tauri
description: Small terminal-first workspace with an editor, git graph and AI panel that uses your own keys or local models.
platforms:
  - macos
  - windows
  - linux
tags:
  - code-editor
  - ai-agents
  - ai
  - libghostty
  - reactjs
licenses:
  - apache-2.0
links:
  website: https://terax.app
distribution:
  channels:
    - type: website
      label: Website download
      url: https://terax.app/#download
      verified: false
whyListed:
  - "It is lightweight and fast, with a minimal memory footprint and a compact 7 MB size, while offering an excellent UI/UX design. It also allows users to keep their workspace hidden from AI when they want."
bestFor:
  - "Developers who want a great terminal or a full-fledged workspace, even if they have a low-end device."
caveats:
  - The AI features need your own API key or a local model; there is no bundled AI service.
  - Development slowed for a few months while the author worked on another project; the README says Terax is back in active development.
  - The Linux AppImage needs FUSE, and some Wayland setups need a rendering workaround.
seo:
  title: "Terax: Terminal Workspace with AI and Git"
  description: Terax is an open-source terminal workspace for macOS, Windows and Linux with an editor,
    a git graph and an AI panel that runs on your own keys or local models.
addedAt: 2026-11-16
updatedAt: 2026-12-03
submittedBy: mahir29flame
---

Terax is a desktop development workspace built around a fast terminal. Beside terminal tabs and splits you get a code editor with Vim mode and optional language servers, a file explorer, a source control panel with a commit graph, and a preview pane that opens local dev servers on its own. An AI side panel can read and edit files, run shell commands once you approve them, plan multi-step work and launch Claude Code in a terminal.

Installers for macOS, Windows and Linux are on GitHub Releases and the website, and the app updates itself. The download is about 7 to 8 MB. The AI runs on your own keys for OpenAI, Anthropic, Gemini, OpenRouter and other providers, or fully offline through Ollama, LM Studio or MLX. Keys are stored in the OS keychain, and there is no account or telemetry.

Where most AI editors put the code editor at the centre, Terax starts from the terminal, which suits people who live in the shell. It stays small because it is built on Tauri and Rust with a native PTY backend, and on Windows any installed WSL distro works as a workspace.
