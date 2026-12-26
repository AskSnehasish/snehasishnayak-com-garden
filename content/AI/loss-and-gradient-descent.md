---
title: "Loss and gradient descent"
description: "A loss function measures the error of a model's predictions."
date: 2026-12-26
tags:
  - ai
  - machine-learning
---
A loss function measures the error of a model's predictions. Gradient descent adjusts parameters in a direction that locally reduces that loss. The learning rate controls the step size. One loss value alone cannot establish whether the model generalises.

## Example

For a house-price model, squared error penalises larger differences more strongly. Gradient descent nudges coefficients that contributed to those errors.

## Try it

Draw y=(x−3)² and trace steps from x=8 towards the minimum. Compare a small and a large step size.

## Connections

- [[AI/neural-networks-compose-transformations|Neural networks compose transformations]]
- [[AI/overfitting-is-not-learning|Overfitting is not learning]]
- [[AI/ai-learning-path|AI learning path]]

## Further reading

[Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)
