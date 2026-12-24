---
name: Spug
repoUrl: https://github.com/openspug/spug
projectType: real-app
category: developer-tools
stack: react
description: Self-hosted web dashboard for Linux host groups, batch SSH commands, browser terminals and deployment workflows.
platforms:
  - web
  - linux
licenses:
  - agpl-3.0
links:
  github: https://github.com/openspug/spug
  docs: https://ops.spug.cc/en/docs/install-docker/
distribution:
  channels:
    - type: self-host
      label: Docker Compose installation guide
      url: https://ops.spug.cc/en/docs/install-docker/
tags:
  - self-hosted
  - ssh
  - server-management
  - automation
  - django
bestFor:
  - Running recurring maintenance commands across groups of Linux hosts.
  - Managing deployments, scheduled jobs and browser terminals from a shared dashboard.
whyListed:
  - Linux hosts are managed over SSH without installing a Spug agent on each one.
  - The repository combines a React web interface with a Django API, background tasks and operational workflows.
caveats:
  - Operators must provide SSH connectivity and manage credentials for the hosts they connect.
  - SSHFS-based file distribution and pipeline data transfer require additional container access to FUSE.
seo:
  title: 'Spug: Open Source SSH Operations Dashboard'
  description: Spug groups Linux hosts for batch SSH jobs and deployments in a web dashboard, with an open-source AGPL-3.0 build for Docker on Linux.
addedAt: 2026-12-24
submittedBy: zyupo
---
## What it does

Spug brings routine Linux operations into a browser interface. Operators can group hosts, run a saved command across several machines and inspect execution results. It also provides a browser terminal, file distribution, application deployments, pipelines, schedules and monitoring. SSH provides the connection to the managed machines. The source includes a React frontend and a Django backend, making it useful to study how a web application ties host inventory and execution workflows together.

## Install

The [Docker Compose installation guide](https://ops.spug.cc/en/docs/install-docker/) describes the official images for amd64 and arm64. The dashboard includes English and Simplified Chinese interfaces. Plan for SSH credentials and network access to managed hosts, and follow the documented FUSE configuration if file distribution or pipeline data transfer relies on SSHFS.

I maintain Spug and submitted this record from the project's documentation and source.
