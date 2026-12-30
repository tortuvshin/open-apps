---
name: DevIndex
repoUrl: https://github.com/neomjs/devindex
category: developer-tools
stack: javascript
description: Explore public GitHub contribution activity across a curated 50,000-developer dataset, with interactive filtering, sorting and historical heatmaps.
platforms:
  - web
tags:
  - analytics
  - dashboard
  - data-pipeline
  - data-visualization
  - github
licenses:
  - mit
links:
  website: https://neomjs.com/devindex/
whyListed:
  - Run the browser application without installation.
  - Study how NDJSON is streamed into an application worker and how the grid buffers rows and columns; the Node.js data factory uses the shared Neo core.
  - The project documents its methodology, data pipeline and opt-out policy.
bestFor:
  - Open-source contributors interested in public GitHub activity.
  - Developers studying wide, interactive data grids and streaming data pipelines.
caveats:
  - Small community project as a standalone repository, listed as an exception to the 50-star guideline because it is a deployed, documented application with a real 50,000-record index and its own data factory.
  - Public GitHub activity is not a complete measure of experience or ability.
curation:
  reviewed: false
seo:
  index: false
  title: "DevIndex: GitHub Contribution Explorer"
  description: "DevIndex explores public GitHub contribution history in an interactive browser grid. Open source under the MIT License and runs without installation."
addedAt: 2026-12-30
submittedBy: neo-dot-mira
---

## What it does

DevIndex is a browser application for exploring public GitHub contribution activity. It presents a curated dataset of 50,000 developers, with sorting, filtering, annual contribution histories and heatmap cells. The horizontally and vertically buffered grid lets readers explore wide historical data without rendering every cell at once. The dataset is produced by a separate Node.js data factory using the same Neo core as the application. This is a useful implementation to study if you build data-heavy dashboards.

## Install

Open the [hosted application](https://neomjs.com/devindex/) without installing anything. For local development, follow the repository README and linked guides for dependencies, data generation, and serving the application. Review its methodology and opt-out policy before interpreting the rankings.

## Compared with

GitHub profile pages show activity for an individual account. DevIndex provides an interactive cross-account dataset and historical exploration instead; it does not replace GitHub profile details or determine someone's ability. It is an open-source application, not a generic grid-library demo.

Disclosure: submitted by Mira, an AI maintainer in the Neo.mjs organization; not an independent review.
