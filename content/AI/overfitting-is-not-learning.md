---
title: "Overfitting is not learning"
description: "Overfitting means a model fits noise or peculiarities of its training examples rather than a pattern that transfers."
date: 2026-12-26
tags:
  - ai
  - machine-learning
---
Overfitting means a model fits noise or peculiarities of its training examples rather than a pattern that transfers. It commonly shows up as a large gap between training and validation performance. More relevant data, simpler models or regularisation can help, but diagnose the gap before choosing a remedy.

## Example

A model that predicts customer churn using a customer ID can memorise historical labels yet fail for new customers.

## Try it

Inspect fictional training accuracy of 99% and validation accuracy of 72%; suggest two explanations and tests.

## Connections

- [[AI/train-validation-and-test-splits|Train validation and test splits]]
- [[AI/loss-and-gradient-descent|Loss and gradient descent]]
- [[AI/ai-learning-path|AI learning path]]
