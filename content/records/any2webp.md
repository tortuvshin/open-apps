---
name: Any2WebP
repoUrl: https://github.com/ixiehao/Any2WebP
category: media
stack: tauri
description: Convert still images, animations and short video clips to WebP or GIF in local batches.
platforms:
  - macos
licenses:
  - mit
links:
  website: https://ixiehao.github.io/Any2WebP/
tags:
  - webp
  - gif
  - image-converter
  - frame-editor
distribution:
  channels:
    - type: website
      platform: macos
      label: Stable Apple silicon DMG
      url: https://ixiehao.github.io/Any2WebP/download/
bestFor:
  - Making or comparing short animated WebP and GIF exports locally.
  - Studying a Tauri app that connects a desktop frame editor to libwebp.
whyListed:
  - The published hummingbird example lets readers compare the source GIF and lossless WebP from the documented workflow.
  - The repository includes the codec, frame-editing workflow, build notes and tests, which make the app useful to study independently of its star count.
caveats:
  - The stable Mac download requires Apple silicon and macOS 26 or later.
  - Video import requires FFmpeg and ffprobe. The separate Windows x64 build is a preview.
seo:
  title: Any2WebP – Open Source WebP and GIF Converter
  description: Batch-convert images and make or edit animated WebP and GIF files without uploading your media.
addedAt: 2026-11-30
submittedBy: ixiehao
---

Any2WebP accepts a batch of source files and opens an export comparison with
the original and the result on the same timeline. It can also assemble stills
into an animation, trim a video clip, or edit the order and duration of frames
in an existing animation. The [hummingbird example](https://ixiehao.github.io/Any2WebP/#formats)
shows one GIF beside the lossless WebP made from it.

The source is an example of a Tauri desktop interface backed by a bundled
libwebp codec. The [development notes](https://github.com/ixiehao/Any2WebP/blob/main/docs/README.md)
point to the build, test and license documentation.

The [stable macOS installer](https://ixiehao.github.io/Any2WebP/download/) requires
Apple silicon and macOS 26 or later. Video import depends on FFmpeg and ffprobe.
Still image conversion does not require them. A separate [Windows x64
preview](https://github.com/ixiehao/Any2WebP/releases/tag/v0.2.32-preview)
is available for testing.
