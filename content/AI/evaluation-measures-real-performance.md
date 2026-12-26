---
title: "Evaluation measures real performance"
description: "Choose an evaluation metric that reflects the cost of mistakes."
date: 2026-12-26
tags:
  - ai
  - machine-learning
---
Choose an evaluation metric that reflects the cost of mistakes. Accuracy can be misleading if one class dominates. Precision asks how many positive predictions are correct; recall asks how many actual positives were found. In a real system also test difficult examples, subgroup performance and drift.

## Example

A detector that labels every ticket routine gets 95% accuracy if only 5% are urgent, yet misses every urgent ticket.

## Try it

For an urgent-ticket detector with 8 true positives, 2 false positives and 4 false negatives, compute precision and recall.

## Connections

- [[AI/train-validation-and-test-splits|Train validation and test splits]]
- [[AI/model-evaluations-need-a-test-set|Model evaluations need a test set]]
- [[AI/ai-learning-path|AI learning path]]

## Further reading

[Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)
