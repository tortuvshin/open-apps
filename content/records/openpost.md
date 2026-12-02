---
submittedBy: rodrgds
name: OpenPost
repoUrl: https://github.com/getopenpost/openpost
projectType: real-app
category: business
stack: svelte
summary: A self-hosted social media scheduler, in the spirit of Buffer, for preparing, reviewing,
  scheduling and tracking posts across several networks from one place. It is a Go server that
  embeds a SvelteKit web interface and also exposes an API, a CLI and an MCP server.
description: Self-hosted social media scheduler to prepare, review, schedule and track posts across networks.
platforms:
  - web
licenses:
  - agpl-3.0
links:
  github: https://github.com/getopenpost/openpost
  website: https://openpo.st
  docs: https://openpo.st/docs
tags:
  - content-creation
  - docker-compose
  - go
  - mcp-server
  - self-hosted
  - social-media-management
  - sveltekit
bestFor:
  - Running a social publishing workflow on your own server.
  - Small teams that want one place to write, schedule and answer posts across social networks.
whyListed:
  - A usable web app with public releases, self-hosting instructions, and source under the AGPL-3.0
    license.
  - Its Go server embeds the SvelteKit interface and exposes an API, CLI, and MCP server.
caveats:
  - Connecting social accounts requires provider OAuth configuration when self-hosted.
  - Posting formats, inbox features and analytics vary by network, and some integrations need provider app approval or publicly reachable media URLs.
  - Major versions arrive often, and some upgrades come with their own migration guide.
relations:
  - type: alternative-to
    to: buffer
    evidence:
      type: repo-topic
      url: https://github.com/getopenpost/openpost
      quote: buffer-alternative
      checkedAt: 2026-09-22
seo:
  title: "OpenPost: Self-Hosted Social Media Scheduler"
  description: OpenPost is a self-hosted web app for preparing, reviewing, scheduling and tracking social media posts across several networks from one place. AGPL-3.0.
addedAt: 2026-09-12
updatedAt: 2026-12-02
source:
  type: submit
  provider: github
  owner: getopenpost
  repo: openpost
  url: https://github.com/getopenpost/openpost
curation:
  reviewed: false
  labels: []
  lenses: []
visibility: keep
---

OpenPost lets you write a post once, adjust the text and media for each account, preview every version and schedule it on a calendar or into a queue. It connects to Instagram, Facebook, LinkedIn, X, TikTok, YouTube, Threads, Bluesky, Mastodon, Pixelfed, Discord, Telegram and several other networks. Comments and direct messages from supported networks land in one inbox, and analytics let you compare how posts did and reuse a good one as a new draft.

You run it with Docker Compose as a single container with PostgreSQL included, and the docs also cover Coolify, Dokploy, Portainer, umbrelOS, NixOS and a plain binary. A hosted version exists, but new signups are on a waitlist while platform approvals finish. AI writing help is optional and uses the provider you configure.

The difference from a scheduler such as Buffer is how much sits in one self-hosted app: an image and carousel editor, a multitrack video editor, and visual workflows that turn GitHub releases or RSS items into drafts for review. Everything is also reachable through an API, a TypeScript SDK, a CLI and an MCP server, so scripts and AI assistants can create and schedule posts.
