---
title: "Agent state is not model memory"
description: "The model's available prompt context is different from application state stored between steps."
date: 2026-12-26
tags:
  - ai
  - agents
---
The model's available prompt context is different from application state stored between steps. Durable state can record progress, verified results, decisions and pending approvals. Store the minimum needed and make each step safe to retry without duplicating an action.

## Example

A workflow records that it created draft ID 42. If it restarts after a timeout, it checks that ID rather than blindly creating another draft.

## Try it

Design a minimal state record for a read-only audit with checkpoints, version and error status.

## Connections

- [[AI/agents-are-loops-with-state|Agents are loops with state]]
- [[AI/human-approval-gates|Human approval gates]]
- [[AI/ai-learning-path|AI learning path]]
