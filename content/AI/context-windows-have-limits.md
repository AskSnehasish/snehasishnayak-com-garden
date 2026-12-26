---
title: "Context windows have limits"
description: "The context window is the bounded amount of tokenised information available to a model for a particular request."
date: 2026-12-26
tags:
  - ai
  - language-models
---
The context window is the bounded amount of tokenised information available to a model for a particular request. The window includes relevant instructions, conversation, supplied documents and, depending on the system, space for generated output. A large window is capacity, not a guarantee that every fact is attended to equally.

## Example

Sending an entire handbook can bury an important clause. Supplying the relevant section and its heading makes the task easier to verify.

## Try it

Give a model a long document and a focused excerpt separately; check whether its answers cite the right sentences.

## Connections

- [[AI/tokens-are-units-of-text|Tokens are units of text]]
- [[AI/retrieval-augmented-generation|Retrieval augmented generation]]
- [[AI/ai-learning-path|AI learning path]]
