---
title: "Model evaluations need a test set"
description: "An evaluation is a repeatable measurement of system behaviour using representative tasks and clear success criteria."
date: 2026-12-26
tags:
  - ai
  - production
---
An evaluation is a repeatable measurement of system behaviour using representative tasks and clear success criteria. Include ordinary cases, edge cases, missing evidence and adversarial inputs. Compare changes against a fixed baseline and inspect failures, not just a single average score.

## Example

An AI-generated summary should be tested for omitted decisions, invented deadlines and whether its evidence links really support each claim.

## Try it

Write ten synthetic test cases for an action-item extractor including two ambiguous and two deliberately misleading inputs.

## Connections

- [[AI/evaluation-measures-real-performance|Evaluation measures real performance]]
- [[AI/reliability-is-a-system-property|Reliability is a system property]]
- [[AI/ai-learning-path|AI learning path]]
