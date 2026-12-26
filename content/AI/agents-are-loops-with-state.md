---
title: "Agents are loops with state"
description: "An agent is a system that repeatedly observes state, chooses a step, may invoke tools, and uses the outcome to decide what to do next."
date: 2026-12-26
tags:
  - ai
  - agents
---
An agent is a system that repeatedly observes state, chooses a step, may invoke tools, and uses the outcome to decide what to do next. It needs stopping conditions, limits and a way to recognise failures. Give a deterministic workflow the steering wheel when the steps are predictable; use agent judgement only where it adds value.

## Example

An editorial assistant can research a claim, compare results and select a source; saving or publishing can remain a deterministic guarded step.

## Try it

Draw an agent loop: observe, plan, act, verify, stop or retry. Add maximum steps and an explicit exit when evidence is insufficient.

## Connections

- [[AI/tool-calling-crosses-a-boundary|Tool calling crosses a boundary]]
- [[AI/agent-state-is-not-model-memory|Agent state is not model memory]]
- [[AI/ai-learning-path|AI learning path]]
