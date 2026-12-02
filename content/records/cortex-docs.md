---
submittedBy: nick-csu
name: Cortex
repoUrl: https://github.com/cortex-docs/cortex
projectType: real-app
category: developer-tools
stack: javascript
summary: A command-line tool that turns your API specs and Markdown into a documentation site, typed
  client SDKs and MCP servers. Written in TypeScript, it reads OpenAPI, AsyncAPI, GraphQL, gRPC,
  OpenRPC and Markdown and outputs static HTML.
description: A command-line tool that turns API specs and Markdown into docs sites, typed SDKs and MCP servers.
sourceDescription: Cortex - Generate interactive docs, typed SDKs from OpenAPI, AsyncAPI, GraphQL,
  gRPC, OpenRPC and MCP servers enriched with custom Markdown.
platforms:
  - linux
  - macos
  - windows
licenses:
  - mit
links:
  github: https://github.com/cortex-docs/cortex
  website: https://cortexdocs.dev
  docs: https://docs.cortexdocs.dev
tags:
  - cli
  - documentation
  - api-documentation
  - code-generation
  - mcp
bestFor:
  - Publishing interactive documentation from several API specification formats and Markdown.
  - Generating typed client SDKs alongside API documentation from the same source files.
  - Exposing API operations as MCP tools for compatible clients.
whyListed:
  - A usable MIT-licensed developer tool with a published npm package and static HTML output.
  - Supports OpenAPI, AsyncAPI, GraphQL, gRPC, and OpenRPC in one documentation workflow.
caveats:
  - Young project (first release August 2026), still on 0.1.x versions.
  - Requires Node.js 20 or newer and npm 10 or newer.
  - The free hosted docs at cortexdocs.dev are a service run by the project, separate from the MIT-licensed CLI, and only for public GitHub repositories.
seo:
  title: "Cortex: API Docs and SDK Generator"
  description: Cortex is an open source CLI that turns OpenAPI, AsyncAPI, GraphQL, gRPC and Markdown
    into static API docs, typed SDKs and an MCP server. Needs Node.js 20.
addedAt: 2026-09-23
updatedAt: 2026-12-03
source:
  type: submit
  provider: github
  owner: cortex-docs
  repo: cortex
  url: https://github.com/cortex-docs/cortex
curation:
  reviewed: false
  labels: []
  lenses: []
visibility: keep
---
## What it does

Cortex reads one config file, cortex.config.yml, that lists your API specs (OpenAPI, AsyncAPI, GraphQL SDL, Protocol Buffer, OpenRPC) and your Markdown pages. From that it builds three things: a static documentation site with interactive API reference pages, typed client SDKs for TypeScript, Python, Go, Java, Kotlin, Ruby, PHP, C#, Rust, C++ and C, and a Node.js MCP server that gives AI clients the specs, SDK guides and docs as tools and resources. Specs that share a language and package name merge into one SDK, and you can override single Eta templates instead of forking a generator. The MCP server can call REST, GraphQL and JSON-RPC operations, but for gRPC it only exposes the .proto files.

## Install

It is an npm package (@cortex-docs/cli) that needs Node.js 20 and npm 10; some target languages also need their own compiler or package manager. After install, cortex init creates a sample project, cortex docs serve previews it locally, and cortex docs build writes plain HTML, CSS and JavaScript that any static host can serve. For a public GitHub repository, cortex deploy publishes the Markdown to a free PROJECT.cortexdocs.dev site, with optional custom domain, and cortex mcp-serve runs a local MCP server straight from the repository.

## Compared with

[API Dash](/apps/apidash/) is a desktop API client: you send requests by hand and copy code snippets for one call at a time. Cortex works from the spec files instead and produces whole SDK packages and a docs site. Pick API Dash for testing an API, Cortex for publishing one.

## Links

- [GitHub repository](https://github.com/cortex-docs/cortex)
- [Official website](https://cortexdocs.dev)
- [Documentation](https://docs.cortexdocs.dev)
- [Live demo](https://demo.cortexdocs.dev)
