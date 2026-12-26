---
title: "Reliability is a system property"
description: "A reliable AI product combines model quality with good input data, validation, observability, permission checks, timeouts and recovery."
date: 2026-12-26
tags:
  - ai
  - production
---
A reliable AI product combines model quality with good input data, validation, observability, permission checks, timeouts and recovery. Measure outcomes in terms of the user's task, along with latency and cost. Use small, bounded retries only when the operation can be retried safely.

## Example

When a draft save times out, checking whether the draft exists before retrying prevents duplicates. Logging the exact saved revision supports verification.

## Try it

Define success, failure, retry and stop rules for a simple research assistant. Add a cost and latency budget.

## Connections

- [[AI/agents-are-loops-with-state|Agents are loops with state]]
- [[AI/model-evaluations-need-a-test-set|Model evaluations need a test set]]
- [[AI/least-privilege-protects-data|Least privilege protects data]]
- [[AI/ai-learning-path|AI learning path]]

## Further reading

[NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
