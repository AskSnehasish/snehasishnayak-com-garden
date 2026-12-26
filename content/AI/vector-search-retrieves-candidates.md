---
title: "Vector search retrieves candidates"
description: "Vector search ranks stored embeddings by similarity to the query embedding, retrieving candidates for later review."
date: 2026-12-26
tags:
  - ai
  - building-with-ai
---
Vector search ranks stored embeddings by similarity to the query embedding, retrieving candidates for later review. Chunking, metadata filters, keyword search and reranking can improve relevance. Retrieval results are hypotheses about relevance, not established answers.

## Example

Searching a handbook for 'vacation carryover' might retrieve related annual leave rules; a metadata filter for the applicable year helps remove obsolete versions.

## Try it

Split five fictional policy pages into passages and compare top results with and without a year filter.

## Connections

- [[AI/embeddings-capture-learned-similarity|Embeddings capture learned similarity]]
- [[AI/retrieval-augmented-generation|Retrieval augmented generation]]
- [[AI/ai-learning-path|AI learning path]]
