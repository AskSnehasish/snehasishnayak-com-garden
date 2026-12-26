---
title: "MCP standardises tool connections"
description: "The Model Context Protocol is an open way for AI applications to discover and interact with capabilities offered by servers."
date: 2026-12-26
tags:
  - ai
  - agents
---
The Model Context Protocol is an open way for AI applications to discover and interact with capabilities offered by servers. It separates hosts, clients and servers and can expose tools or contextual resources. The protocol does not itself guarantee safe permissions, accurate data or compatibility in every host.

## Example

A notes server can expose a search operation and a document resource without each AI host needing a bespoke integration format.

## Try it

Sketch a host, client, notes server and permission layer. Mark which operation is read-only and which can write.

## Connections

- [[AI/tool-calling-crosses-a-boundary|Tool calling crosses a boundary]]
- [[AI/least-privilege-protects-data|Least privilege protects data]]
- [[AI/ai-learning-path|AI learning path]]

## Further reading

[Model Context Protocol: architecture overview](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture)
