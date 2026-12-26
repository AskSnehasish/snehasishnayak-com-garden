---
title: "Fine tuning versus retrieval"
description: "Fine-tuning adapts a model's parameters to examples of a desired task or behaviour."
date: 2026-12-26
tags:
  - ai
  - building-with-ai
---
Fine-tuning adapts a model's parameters to examples of a desired task or behaviour. Retrieval provides external facts during inference. Use retrieval for frequently updated or traceable knowledge; consider fine-tuning when consistent behaviour is the challenge and examples demonstrate what good looks like. Start with a measured baseline.

## Example

An internal policy changes monthly: retrieval can surface the current policy. A consistent classification style may benefit from fine-tuning if prompting is inadequate.

## Try it

Choose prompting, retrieval or fine-tuning for three cases: current travel rules, formatting summaries and classifying technical support messages.

## Connections

- [[AI/retrieval-augmented-generation|Retrieval augmented generation]]
- [[AI/training-versus-inference|Training versus inference]]
- [[AI/ai-learning-path|AI learning path]]
