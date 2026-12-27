---
name: Fern
repoUrl: https://github.com/xgirls-dev/fern
category: media
stack: javascript
description: Desktop studio for chat, images, video and speech with AI models that run on your own computer.
platforms:
  - windows
  - linux
  - macos
  - desktop
licenses:
  - mit
links:
  website: https://prettybench.org/fern
distribution:
  channels:
    - type: github-releases
      label: GitHub Releases
      url: https://github.com/xgirls-dev/fern/releases/latest
tags:
  - local-ai
  - image-generation
  - ai-chat
  - text-to-speech
  - openvino
whyListed:
  - Chat, image, video and speech tools share one app, and prompts and results stay on the computer.
  - It is built around Intel graphics, which few local AI apps focus on.
bestFor:
  - People with a recent Intel GPU who want to run image and chat models without a cloud service.
caveats:
  - Young project (first release September 2026), listed as an exception to the 50-star guideline because it is a complete local studio with regular releases and published benchmarks.
  - Windows is the main platform. The Linux build is a beta made for Omarchy, and the Mac build is an unnotarized preview with fewer features.
  - Video and speech work on Windows only, and video needs a compatible Intel GPU.
  - Models are downloaded separately, can take many gigabytes and have their own licenses.
seo:
  index: false
  title: "Fern: Open Source Local AI Studio"
  description: "Small community project: Fern runs AI chat, images, video and speech on your own computer, mainly on Windows. Open source under the MIT License."
addedAt: 2026-12-28
submittedBy: xgirls-dev
---

## What it does

Fern puts local AI tools in one desktop app. You can chat with a model, attach a photo or a document, and ask for an image in the same conversation. Separate workspaces create and edit images, turn a still picture into a short clip, and generate speech. Once the models are downloaded, generation can run offline.

## Install

On Windows, run the installer from GitHub Releases, then pick models inside the app. Check the download size first. There is a package for Omarchy Linux and a preview for Apple silicon Macs with macOS 15 or later.

## Compared with

[ComfyUI](/apps/comfyui/) builds image and video work from connected nodes and gives more control. [Jan](/apps/jan/) focuses on chat with local models. Fern covers chat, images, video and speech with simpler screens, but supports less hardware.
