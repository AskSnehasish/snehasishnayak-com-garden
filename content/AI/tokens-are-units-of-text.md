---
title: "Tokens are units of text"
description: "Language models process token sequences rather than directly reading whole words or characters."
date: 2026-12-26
tags:
  - ai
  - language-models
---
Language models process token sequences rather than directly reading whole words or characters. A tokenizer maps pieces of text to integers; the exact split depends on the tokenizer and language. Token count affects how much context can fit and, for many APIs, cost.

## Example

A common word might be one token, while an unfamiliar name could split into several. The same text can have different token counts across models.

## Try it

Tokenise a short English and Hindi phrase using a provider's tokenizer and compare results.

## Connections

- [[AI/context-windows-have-limits|Context windows have limits]]
- [[AI/generative-models-predict-possibilities|Generative models predict possibilities]]
- [[AI/ai-learning-path|AI learning path]]
