---
name: Looptake
repoUrl: https://github.com/loruorg/looptake
category: media
stack: rust
description: Open-source AI video studio that makes clips, ads, music videos, short films and whole series with the same cast in every shot.
platforms:
  - web
  - linux
licenses:
  - agpl-3.0
links:
  github: https://github.com/loruorg/looptake
  website: https://looptake.com
  docs: https://looptake.com/developers/docs/self-host
distribution:
  channels:
    - type: self-host
      label: Docker image for linux/amd64 and linux/arm64, with Docker Compose
      url: https://hub.docker.com/r/loruorg/looptake
      verified: true
tags:
  - self-hosted
  - foss-alternative
  - ai
  - video-generation
  - mcp-server
  - rest-api
  - cli
bestFor:
  - Making a video with many shots, from a one-line brief to script, storyboard, shots, edit and render, with the same characters in every shot.
  - Running AI video on your own server with your own provider keys or local models.
  - Driving video work from an agent or a script through the REST API, the CLI or the MCP server.
whyListed:
  - Self-hosting is free with no limits on seats or use, and the database, media and keys stay on your server and in your bucket.
  - It works with OpenRouter, fal, Replicate, any OpenAI-compatible server such as Ollama, and a local ComfyUI, so local models can make a whole video with no paid key.
  - It has a REST API with an OpenAPI 3.1 spec, a CLI, a TypeScript SDK and an MCP server.
caveats:
  - Early-stage project by one developer, listed as an exception to the 50-star guideline because it is a complete self-hosted video studio with a multi-arch Docker image, a REST API, a CLI and an MCP server.
  - Cloud models read their inputs by URL, so a server that uses them needs a storage bucket that the internet can reach, such as Cloudflare R2 or Backblaze B2.
  - Contributions need a signed Contributor License Agreement.
  - The hosted version, Looptake Cloud, has a Free plan with a watermark and paid plans.
relations:
  - type: alternative-to
    to: higgsfield
    evidence:
      type: self-described
      url: https://github.com/loruorg/looptake
      quote: "Open-source AI video studio with every Higgsfield feature"
      checkedAt: 2026-12-29
seo:
  index: false
  title: "Looptake: Open Source AI Video Studio"
  description: Looptake makes clips, ads, music videos and series with the same cast in every shot. Self-host it free with Docker, open source under the AGPL-3.0 license.
addedAt: 2026-12-29
submittedBy: zhom
---

## What it does

Looptake is an open-source AI video studio. A production starts from one line: an agent writes
the script and the storyboard, each shot gets a first frame and then a video take, and a timeline
editor adds captions, music and transitions before a review step checks the render for loudness,
black or frozen frames and silence. Characters, places and props are saved once as Elements, so
every shot uses the same sheet, and a series keeps a bible with its cast and tone. People use it
for short films, micro-dramas, music videos cut on the beat, UGC and product ads, trailers and
explainers. Every person made with it is AI-made.

## Install

Download the compose file from the repository and run `docker compose up -d`, then open port 8080
and add provider keys or a local model server in Settings. It needs Docker with Compose v2, 2 CPU
cores and 4 GB of RAM. MinIO comes in the compose file for local storage.

## Compared with

[ComfyUI](/apps/comfyui/) builds one generation at a time from a node graph. Looptake can run
ComfyUI workflows as a provider and adds what a video with many shots needs around them: a
script, a consistent cast, an edit and a review.
