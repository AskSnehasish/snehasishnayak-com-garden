---
title: "Train validation and test splits"
description: "Training data fits parameters."
date: 2026-12-26
tags:
  - ai
  - foundations
---
Training data fits parameters. Validation data helps select model settings. Test data is held aside for a final estimate of performance on unseen examples. Leakage occurs when information unavailable at prediction time slips into learning or evaluation, making scores deceptively optimistic.

## Example

If copies of the same article appear in both train and test sets, a classifier may appear better than it really is.

## Try it

Divide 100 dated examples into earlier training, middle validation and later test sets.

## Connections

- [[AI/overfitting-is-not-learning|Overfitting is not learning]]
- [[AI/evaluation-measures-real-performance|Evaluation measures real performance]]
- [[AI/ai-learning-path|AI learning path]]

## Further reading

[Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)
