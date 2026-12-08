---
title: "What I learned from experimenting with LLM inference"
description: "A draft about local inference, cloud APIs, streaming and reasoning effort."
slug: llm-inference-experiments
publishedAt: 2026-12-08
category: applied-ai
tags: [python, llm, inference]
draft: true
---

This is a private local-preview draft and an article starter, not a published article.

## What I wanted to understand

- How local and cloud inference APIs differ.
- How streaming responses reach a Python client.
- How reasoning effort changes token usage and latency.

## Streaming responses

Add the experiment, code and verified observations here.

```python
# Example: inspect streaming lines from an HTTP response.
for line in response.iter_lines():
    if line:
        print(line)
```

## Reasoning effort

Add the measurements and limitations of the experiment here.

## Architecture

![Illustrative request flow](./images/request-flow.svg)

## Next steps

Review the article, remove these prompts and set `draft: false` only when ready to publish.
