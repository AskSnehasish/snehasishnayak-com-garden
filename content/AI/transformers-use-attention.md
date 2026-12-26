---
title: "Transformers use attention"
description: "Attention lets a model combine information from positions in a sequence by assigning different weights to their representations."
date: 2026-12-26
tags:
  - ai
  - language-models
---
Attention lets a model combine information from positions in a sequence by assigning different weights to their representations. Transformers use attention and other layers to process relationships across text. Causal language models restrict access to future tokens during generation. Attention weights do not automatically explain a model's decision.

## Example

In 'the book that the students read was old', the model can relate 'was' to 'book' even with words in between.

## Try it

Mark the word relationships in a sentence, then explain why a fixed adjacent-word rule may miss them.

## Connections

- [[AI/neural-networks-compose-transformations|Neural networks compose transformations]]
- [[AI/tokens-are-units-of-text|Tokens are units of text]]
- [[AI/ai-learning-path|AI learning path]]

## Further reading

[Vaswani et al., Attention Is All You Need (2017)](https://arxiv.org/abs/1706.03762)
