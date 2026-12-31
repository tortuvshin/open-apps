---
name: AibotOps Community
repoUrl: https://github.com/whatmryang/AibotOps-Community
projectType: real-app
category: developer-tools
description: A self-hosted Linux dashboard with resource alerts, browser SSH terminals and optional AI explanations for up to three hosts.
platforms:
  - web
  - linux
licenses:
  - apache-2.0
links:
  github: https://github.com/whatmryang/AibotOps-Community
  website: https://www.jyops.cn/en/products.html#aibotops
  docs: https://github.com/whatmryang/AibotOps-Community/blob/main/README.en.md
distribution:
  channels:
    - type: self-host
      label: Docker Compose setup and local demo
      url: https://github.com/whatmryang/AibotOps-Community/blob/main/README.en.md
tags:
  - self-hosted
  - server-monitoring
  - ssh
  - alerting
  - nginx
bestFor:
  - Investigating a resource alert on a small Linux server without switching SSH clients.
  - Learning how to check a web firewall rule against a local demo and a control page.
whyListed:
  - The local demo and its automated test check that a restricted path is blocked while a separate page remains accessible.
  - The dashboard keeps optional AI explanations separate from command execution in the terminal.
caveats:
  - Young project (December 2026), proposed as an exception to the 50-star guideline because its local demo and automated checks let readers verify the behavior without providing server credentials.
  - The community edition supports one administrator and up to three Linux hosts reachable over SSH.
  - AI explanations require a separate model endpoint and may incur provider fees.
  - The web interface is in Chinese, with an English setup guide.
seo:
  title: 'AibotOps Community: Linux Host Monitor'
  description: AibotOps Community monitors three Linux hosts from a browser. This open source dashboard runs in Docker and gives one operator an SSH terminal.
  index: false
addedAt: 2026-12-31
submittedBy: whatmryang
---
## What it does

When a disk alert arrives, the first question is which machine to open. AibotOps Community puts a terminal button on each host card. The operator can inspect the affected machine over SSH, then check the next sample to see whether disk usage has fallen. Acknowledging an event does not mean the disk has recovered.

The optional AI feature sends CPU, memory and root partition usage to a configured model when the operator requests an explanation. The model cannot run commands. The dashboard also groups repeated security events so an operator can review them together.

## Install

Follow the [English Docker Compose guide](https://github.com/whatmryang/AibotOps-Community/blob/main/README.en.md) and enable the bundled Nginx demo. No production host is required. Set a sample path to log only, request it, then switch to blocking. The same path should return HTTP 403 while the home page still loads. This checks one rule, not the security of a production site.

## Compared with

[Spug](/apps/spug/) supports batch commands and deployment workflows across host groups. AibotOps Community is for one operator investigating a few hosts individually. Its FastAPI backend and Vue interface also make it possible to study how a browser terminal connects to a specific host.
