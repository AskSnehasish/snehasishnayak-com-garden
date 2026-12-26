---
title: "Tool calling crosses a boundary"
description: "Tool calling lets an AI system propose or request a structured operation that application code can execute."
date: 2026-12-26
tags:
  - ai
  - agents
---
Tool calling lets an AI system propose or request a structured operation that application code can execute. The trusted application must decide what is permitted, validate arguments, enforce access control, and return the actual result. A generated tool request is not proof an action succeeded.

## Example

A model suggests creating a reminder. The app checks the destination, date, and approval; after execution it reads back the stored reminder.

## Try it

Design an allowed read-only lookup and a separate write operation. List the checks needed before and after the write.

## Connections

- [[AI/structured-outputs-constrain-shape|Structured outputs constrain shape]]
- [[AI/human-approval-gates|Human approval gates]]
- [[AI/ai-learning-path|AI learning path]]
