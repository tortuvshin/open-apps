---
name: Colliedesk
repoUrl: https://github.com/colliedesk/colliedesk
category: business
stack: go
description: Open-source helpdesk for small support teams, with a shared email inbox, a help center, AI reply drafts and an MCP server.
platforms:
  - web
  - linux
licenses:
  - agpl-3.0
tags:
  - help-desk
  - ticketing
  - shared-inbox
  - knowledge-base
  - mcp
  - self-hosted
distribution:
  channels:
    - type: self-host
      label: Docker Compose install
      url: https://colliedesk.com/docs/self-host
    - type: web-app
      label: Colliedesk Cloud
      url: https://colliedesk.com
bestFor:
  - Small support teams that answer customer email together and want one shared inbox with assignment, tags and internal notes.
  - Teams moving off Freshdesk who want to check that every ticket, reply and attachment came across.
whyListed:
  - Inbox, help center, live chat widget, AI reply drafts and triage, and the MCP server are all in the open-source code, and self-hosting is free with every feature.
  - The Freshdesk import ends with a reconcile report that counts tickets, replies and attachments on both sides, and every workspace exports as one ZIP.
caveats:
  - Young project (first release v1.0.0, November 2026), listed as an exception to the 50-star guideline because it ships tagged releases and a documented one-command Docker install.
  - The hosted Colliedesk Cloud is paid, priced per workspace rather than per agent; self-hosting is free.
seo:
  index: false
  title: "Colliedesk: Open Source Helpdesk"
  description: Colliedesk is a helpdesk for small support teams, open source under the AGPL-3.0, with a shared inbox and help center. Self-host free with Docker.
addedAt: 2026-12-06
submittedBy: hiimchinh
---

## What it does

Customer email arrives in one shared inbox where agents assign, tag, add internal notes and reply. Colliedesk also has a help center (knowledge base), a live chat widget, AI reply drafts and triage, and an MCP server so an AI agent can work the inbox within its permissions. It imports from Freshdesk with a reconcile report that counts tickets, replies and attachments on both sides, and it exports every workspace as one ZIP.

## Install

Self-hosting uses Docker with Compose v2: one install command starts the server container and PostgreSQL. The guide is at https://colliedesk.com/docs/self-host. Colliedesk Cloud is the hosted option, with a 14-day free trial.

## Compared with

Colliedesk is a small-team shared inbox and help center written in Go and TypeScript. Other self-hosted helpdesks listed here are [Zammad](/apps/zammad/), [FreeScout](/apps/freescout/) and [Frappe Helpdesk](/apps/frappe-helpdesk/); the full comparison is in [open-source Zendesk alternatives](/collections/open-source-zendesk-alternatives/).
