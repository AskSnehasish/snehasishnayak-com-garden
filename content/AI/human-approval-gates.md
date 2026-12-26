---
title: "Human approval gates"
description: "Use explicit approval before actions whose consequences are difficult to undo, such as external messages, payments, publishing or deleting records."
date: 2026-12-26
tags:
  - ai
  - agents
---
Use explicit approval before actions whose consequences are difficult to undo, such as external messages, payments, publishing or deleting records. Show the exact proposed action and its target. Verify the real result afterwards rather than assuming success from a request. Read-only research normally needs fewer gates than consequential writes.

## Example

An AI can prepare a post, but publication should follow a deliberate check of the exact content, destination and intended release time.

## Try it

Design a publish workflow that rejects stale revisions, duplicate operations and requests without approval.

## Connections

- [[AI/tool-calling-crosses-a-boundary|Tool calling crosses a boundary]]
- [[AI/least-privilege-protects-data|Least privilege protects data]]
- [[AI/ai-learning-path|AI learning path]]
