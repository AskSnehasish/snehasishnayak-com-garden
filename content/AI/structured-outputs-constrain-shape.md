---
title: "Structured outputs constrain shape"
description: "A schema can describe the required structure of a model's answer, such as named JSON fields and allowed values."
date: 2026-12-26
tags:
  - ai
  - building-with-ai
---
A schema can describe the required structure of a model's answer, such as named JSON fields and allowed values. Where supported, constrained generation improves syntactic conformance. It does not guarantee that values are true or authorise downstream actions. Validate content separately.

## Example

A valid JSON object may still contain a false due date. Verify that date against the supplied source before it is added to a calendar.

## Try it

Define a schema with task, due_date and evidence fields. Test an input containing no deadline.

## Connections

- [[AI/prompting-defines-the-task|Prompting defines the task]]
- [[AI/tool-calling-crosses-a-boundary|Tool calling crosses a boundary]]
- [[AI/ai-learning-path|AI learning path]]
