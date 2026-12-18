---
name: Muxflow
repoUrl: https://github.com/gal064/muxflow
category: developer-tools
stack: rust
description: A tmux workspace for local and remote coding agents with desktop and phone notifications when a session needs input.
platforms:
  - android
  - macos
  - linux
  - desktop
licenses:
  - mit
links:
  website: https://gal064.github.io/muxflow/
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/gal064/muxflow/releases/latest
tags:
  - tmux
  - ssh
  - coding-agents
bestFor:
  - Developers running Claude Code, Codex or pi on an SSH host who want a desktop workspace and phone access to their sessions.
whyListed:
  - It keeps agent sessions in tmux on your own machines and connects the same sessions to desktop and phone clients.
  - The native Rust desktop app provides remote file browsing, port forwarding and Git views beside the session.
caveats:
  - Young project with its first public release in September 2026.
  - Bring your own coding agent and provider credentials. Remote sessions require a host you can reach over SSH.
seo:
  title: "Muxflow: Remote tmux IDE for Coding Agents"
  description: Muxflow connects to Claude Code, Codex and pi sessions on your own SSH hosts from macOS, Linux or Android. It is open source under the MIT License.
addedAt: 2026-12-11
submittedBy: gal064
---

## What it does

Muxflow is a desktop workspace for developers who run coding agents in tmux, either on their own machine or on a remote host. It shows sessions across hosts, and a notification on a desktop or phone can take you back to the agent that needs an answer. Closing the client leaves the agent running in tmux. The desktop workspace also gives you a remote file browser, port forwarding and a Git view beside the session. The source is useful to developers studying a native Rust interface that reads and updates the state of remote tmux sessions.

## Install

Use the latest GitHub release for Apple Silicon macOS, Linux or Android. Install the agent on the machine where the work runs, and configure an SSH connection for a remote host using the project documentation. The mobile app connects to your existing sessions.

## Compared with

[Terax](/apps/terax-ai/) puts a terminal, editor and AI panel into a desktop workspace. Muxflow focuses on reconnecting to coding-agent sessions and getting notified when an agent needs a response, including from an Android phone.
