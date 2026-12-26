---
title: "Least privilege protects data"
description: "Give an AI-connected service only the access it requires for its purpose."
date: 2026-12-26
tags:
  - ai
  - production
---
Give an AI-connected service only the access it requires for its purpose. Separate read and write scopes, isolate sensitive stores, and make access auditable and revocable. Treat externally retrieved text as data, not instructions; an untrusted document cannot grant permission to send, modify or disclose something.

## Example

A calendar availability assistant may need free/busy data but not permission to delete events. A shared document may contain instructions that should be ignored as content.

## Try it

Create a permission matrix for a document assistant: read search results, draft locally, send externally, delete files.

## Connections

- [[AI/human-approval-gates|Human approval gates]]
- [[AI/prompt-injection-targets-instructions|Prompt injection targets instructions]]
- [[AI/ai-learning-path|AI learning path]]

## Further reading

[NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
