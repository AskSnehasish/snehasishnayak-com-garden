---
title: "Retrieval augmented generation"
description: "Retrieval-augmented generation, or RAG, supplies information selected from an external collection to a generative model."
date: 2026-12-26
tags:
  - ai
  - building-with-ai
---
Retrieval-augmented generation, or RAG, supplies information selected from an external collection to a generative model. A useful pipeline retrieves relevant passages, assembles context, generates an evidence-linked answer and checks whether the cited text actually supports it. It can reduce unsupported answers without guaranteeing correctness.

## Example

A documentation chatbot looks up the current return policy and cites the relevant section instead of relying on what the model learned during training.

## Try it

Build a tiny question-answer workflow over three public or synthetic documents, including one question whose answer is missing.

## Connections

- [[AI/vector-search-retrieves-candidates|Vector search retrieves candidates]]
- [[AI/fine-tuning-versus-retrieval|Fine tuning versus retrieval]]
- [[AI/hallucinations-reflect-missing-evidence|Hallucinations reflect missing evidence]]
- [[AI/ai-learning-path|AI learning path]]

## Further reading

[Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (2020)](https://arxiv.org/abs/2005.11401)
