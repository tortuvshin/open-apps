---
name: "Widefleet"
repoUrl: https://github.com/widefleet/widefleet
category: developer-tools
stack: rust
description: "Widefleet is a self-hostable platform for deploying internal tools built with Claude Code, Codex, ChatGPT or other AI agents. Each app gets company sign-in, access controls, a database, file storage and logs."
sourceDescription: "Open-source MCP gateway and platform for internal apps built with AI: company sign-in, access rules, a database and logs for every app."
platforms:
  - ios
  - android
  - web
  - macos
  - windows
  - linux
  - desktop
tags:
  - internal-tools
  - self-hosted
  - ai-agents
  - mcp-gateway
  - deployment
  - app-hosting
  - sso
licenses:
  - mit
links:
  website: https://widefleet.com
distribution:
  channels:
    - type: web-app
      platform: web
      label: Web app
      url: https://app.widefleet.com/sign-up
      verified: false
    - type: self-host
      label: Self-host
      url: https://widefleet.com/docs/self-hosting/installation
      verified: false
whyListed:
  - "The entire platform is MIT-licensed, including single sign-on and access controls."
  - "Teams keep their application source code in their own repositories and can use their preferred coding agents."
  - "Each app gets its own database, file storage, deployment history and logs."
  - "A built-in MCP gateway lets employees interact with internal applications from ChatGPT and Claude using their existing permissions."
  - "It offers a self-hostable alternative to proprietary internal tool platforms such as Retool."
bestFor:
  - "Developers who build internal tools with Claude Code, Codex or other coding agents and need somewhere to deploy them."
  - "IT and platform teams that want centralized access controls for employee-built applications."
  - "Operations teams building dashboards, approval workflows and business applications with AI."
  - "Companies looking for a self-hosted, open-source alternative to Retool or other internal tool platforms."
seo:
  title: "Widefleet: Host Internal Tools Built by AI"
  description: "Widefleet hosts internal tools built with AI coding agents, with company sign-in, access rules and a database for each. Open source under the MIT License."
caveats:
  - "Young project (first release October 2026), so expect changes between versions."
  - "Widefleet focuses on code-based applications and does not include a visual drag-and-drop app builder."
  - "Self-hosting requires maintaining your own infrastructure, including updates and backups."
addedAt: 2026-12-15
submittedBy: jonathanlaib
---

Widefleet is an open-source platform for building, deploying and managing internal tools with AI coding agents.

A common problem with tools built using Claude Code, Codex or ChatGPT is what happens after the first working prototype. Sharing an application with colleagues typically requires hosting, authentication, a database, permissions and ongoing maintenance. Widefleet provides these capabilities in one self-hostable platform.

## How it works

Developers can create applications using their preferred coding agent, keep the source code in their own repositories and deploy through the Widefleet CLI. 

Each application can use its own database, file storage, background jobs and scheduled workflows. Administrators manage company sign-in, access groups and connections to internal systems centrally.

Widefleet also includes an MCP gateway. Employees can interact with applications through AI assistants such as ChatGPT and Claude, with access governed by their existing permissions.

## How it compares to Retool and Appsmith

Retool and Appsmith provide visual environments for building internal applications. Widefleet takes a code-first approach, where developers or AI agents write the application using standard web frameworks.

This makes it particularly relevant for teams that already use AI coding tools and want to retain control over their source code, deployment infrastructure and application data.

## Example use cases

- Internal CRM and customer support tools
- Inventory management and operational dashboards
- Purchase requests and approval workflows
- Administrative interfaces for existing business systems
- Internal applications accessible through AI assistants

## Self-hosting and licensing

Widefleet is released under the MIT license. The self-hosted version includes company SSO, access controls, workflows and the MCP gateway. A managed cloud version is also available.

The repository includes a local Docker demo with a sample application and test identities, so developers can evaluate the platform without configuring a production identity provider.
