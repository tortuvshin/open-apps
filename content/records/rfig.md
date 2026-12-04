---
name: "rfig"
repoUrl: https://github.com/tamia6/rfig
category: developer-tools
stack: rust
description: "Command completion menus and directory-scoped history suggestions for zsh, Bash and Fish on macOS and Linux."
sourceDescription: "Command completion menus and history-based autosuggestions for zsh, Bash and Fish on macOS and Linux"
platforms:
  - macos
  - linux
tags:
  - cli
  - shell-autocomplete
  - terminal
links:
  website: https://tamia6.github.io/rfig/
bestFor:
  - Terminal users on macOS or Linux who want completion menus without a cloud account.
  - People who rerun the same commands in each project directory and want history suggestions scoped to it.
whyListed:
  - "Adds progressive completion menus and history suggestions to existing shells without a cloud account."
  - "Its Rust engine and shell adapters are useful examples of interactive terminal integration."
caveats:
  - Young project (first release September 2026), listed as an exception to the 50-star guideline because it ships versioned releases, a Homebrew tap and prebuilt binaries for three shells, with outside bug reports fixed in releases.
  - "Requires Bash 4.4+ or Fish 3.6+ for those integrations."
  - "Completion coverage depends on installed definitions; history suggestions replace the shell or plugin equivalents while enabled."
addedAt: 2026-10-24
updatedAt: 2026-12-03
submittedBy: tamia6
licenses:
  - mit
seo:
  index: false
  title: "rfig: Open Source Terminal Autocomplete"
  description: "rfig is an MIT-licensed terminal add-on that brings completion menus and directory-scoped history suggestions to zsh, Bash and Fish on macOS and Linux."
---

## Why it is worth using or studying

rfig adds command-completion menus and directory-scoped history suggestions to zsh, Bash and Fish without requiring a cloud service. Its Rust engine and separate shell adapters make it useful to study how interactive completion, candidate ranking and history suggestions fit into existing shells.

Completion coverage depends on the definitions available in the environment. Bash 4.4+ and Fish 3.6+ are required for those adapters, and enabling history suggestions replaces equivalent shell or plugin functionality.
