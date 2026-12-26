---
title: "AI learning path"
description: "A practical six-week map from machine learning fundamentals to reliable AI agents."
date: 2026-12-26
tags:
  - ai
  - learning-path
---
A practical route to understand how AI works, build useful systems, and judge whether they are reliable. The path contains **30 atomic notes**, each independently readable, linked to related ideas, and paired with a practical exercise. It is designed for a curious builder with some technical familiarity, not for someone who already needs a machine learning degree.

**Start here:** [[AI/ai-is-a-family-of-approaches|AI is a family of approaches]] · [[AI/learning-loop-beats-passive-reading|Learning loop beats passive reading]]

Allow roughly 30–45 minutes a day, five days a week. If you already understand a topic, try the exercise first and move on if you can explain the idea without the note. Basic Python, algebra and probability help, but the first pass can be done with pencil and paper or a spreadsheet.

## Week 1: Foundations

- [[AI/ai-is-a-family-of-approaches|AI is a family of approaches]]
- [[AI/learning-from-examples|Learning from examples]]
- [[AI/supervised-and-unsupervised-learning|Supervised and unsupervised learning]]
- [[AI/train-validation-and-test-splits|Train validation and test splits]]

**Milestone:** Explain the difference between a rule, a learned prediction, and an AI-generated output; draw the train–validate–test flow.

## Week 2: Machine learning

- [[AI/overfitting-is-not-learning|Overfitting is not learning]]
- [[AI/loss-and-gradient-descent|Loss and gradient descent]]
- [[AI/neural-networks-compose-transformations|Neural networks compose transformations]]
- [[AI/evaluation-measures-real-performance|Evaluation measures real performance]]
- [[AI/training-versus-inference|Training versus inference]]

**Milestone:** Train or follow a small classifier example and interpret its errors without relying on accuracy alone.

## Week 3: Language models

- [[AI/generative-models-predict-possibilities|Generative models predict possibilities]]
- [[AI/tokens-are-units-of-text|Tokens are units of text]]
- [[AI/embeddings-capture-learned-similarity|Embeddings capture learned similarity]]
- [[AI/transformers-use-attention|Transformers use attention]]
- [[AI/context-windows-have-limits|Context windows have limits]]
- [[AI/hallucinations-reflect-missing-evidence|Hallucinations reflect missing evidence]]

**Milestone:** Explain how an LLM turns text into tokens and generates a response, why attention and embeddings matter, and why confident answers can be wrong.

## Week 4: Building with AI

- [[AI/prompting-defines-the-task|Prompting defines the task]]
- [[AI/structured-outputs-constrain-shape|Structured outputs constrain shape]]
- [[AI/vector-search-retrieves-candidates|Vector search retrieves candidates]]
- [[AI/retrieval-augmented-generation|Retrieval augmented generation]]
- [[AI/fine-tuning-versus-retrieval|Fine tuning versus retrieval]]

**Milestone:** Build a small read-only question-answering workflow over synthetic notes. Return supporting passages and abstain when evidence is absent.

## Week 5: Agents

- [[AI/tool-calling-crosses-a-boundary|Tool calling crosses a boundary]]
- [[AI/agents-are-loops-with-state|Agents are loops with state]]
- [[AI/agent-state-is-not-model-memory|Agent state is not model memory]]
- [[AI/mcp-standardises-tool-connections|MCP standardises tool connections]]
- [[AI/human-approval-gates|Human approval gates]]

**Milestone:** Design a bounded agent loop that uses a read-only tool, records durable state, and requires permission for a consequential action.

## Week 6: Production

- [[AI/model-evaluations-need-a-test-set|Model evaluations need a test set]]
- [[AI/least-privilege-protects-data|Least privilege protects data]]
- [[AI/prompt-injection-targets-instructions|Prompt injection targets instructions]]
- [[AI/reliability-is-a-system-property|Reliability is a system property]]

**Milestone:** Run a fixed set of evaluation cases, measure mistakes and cost, and document the safety and reliability trade-offs.

## Capstone: a reliable personal knowledge assistant

Use a small set of public or synthetic Markdown notes, not private information. Build progressively:

1. Accept a question and produce an answer with a clear success criterion.
2. Retrieve relevant notes and return source-linked answers or an explicit unknown.
3. Validate a structured response; add one read-only tool and a bounded agent loop if useful.
4. Test ten representative questions, including unavailable information and misleading embedded instructions. Compare quality, latency and cost against a simple baseline.
5. Document what is safe to automate, what needs approval, and where the system fails.

The goal is not to make the assistant appear intelligent. It is to demonstrate useful, measurable behaviour under clear limits.

## How to maintain this garden

Read one note, attempt its exercise, and explain the idea from memory. Add a new Markdown file only when you can state a separate idea; otherwise refine the existing note. Link to precise prerequisites and related concepts, not every vaguely related topic. Keep examples synthetic or public and do not put credentials, private notes or personal data into this public repository.

Start with [[AI/learning-loop-beats-passive-reading|Learning loop beats passive reading]].

## Primary learning resources

- [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)
- [Attention Is All You Need (2017)](https://arxiv.org/abs/1706.03762)
- [Retrieval-Augmented Generation (2020)](https://arxiv.org/abs/2005.11401)
- [Model Context Protocol architecture](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
