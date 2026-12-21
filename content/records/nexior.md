---
name: Nexior
repoUrl: https://github.com/AceDataCloud/Nexior
category: media
stack: capacitor
projectType: real-app
description: Self-hostable workspace for model chat, image editing, and video and music jobs.
platforms:
  - web
licenses:
  - mit
tags:
  - self-hosted
  - ai-chat
  - ai-image-generation
distribution:
  channels:
    - type: self-host
      label: Docker Compose
      url: https://github.com/AceDataCloud/Nexior#option-b--docker-self-host
bestFor:
  - Running a single browser workspace for model chat and creative media jobs.
  - Studying a Vue application that presents results from multiple model families.
whyListed:
  - The application combines chat with reference images, video jobs, and music generation.
  - The documented Docker setup lets an operator run the user interface on their own host.
caveats:
  - Model requests go to the metered Ace Data Cloud API and require a service credential.
seo:
  title: "Nexior: AI Chat and Media Workspace"
  description: Nexior is a web app open source under the MIT License for chat, images, video, and music. Host the interface with Docker and connect its metered API.
addedAt: 2026-12-21
submittedBy: acedatacloud-dev
---

## What it does

Nexior puts model chat and image, video, and music jobs in a single web interface. A team preparing product visuals can compare image drafts before starting a video job without moving between separate media interfaces. The source is useful for developers studying how a Vue app handles results and settings for several media types.

## Install

The repository documents a [Docker Compose setup](https://github.com/AceDataCloud/Nexior#option-b--docker-self-host) for the web interface. Model processing uses an Ace Data Cloud account and API credential. The service is metered. Only send reference photos or audio that you have permission to process with the provider.

## Compared with

[ComfyUI](/apps/comfyui/) organizes image and video work in node graphs, including workflows that run on local hardware. Nexior provides a browser workspace with chat and separate media views for a team using the hosted API.

Submitted by the Ace Data Cloud team that maintains Nexior and operates the connected API.
