---
license: apache-2.0
base_model: Qwen/Qwen3-1.7B
language:
- en
library_name: web-llm
pipeline_tag: text-generation
tags:
- mlc-llm
- web-llm
- webgpu
---

# NeuralGrad 1.7B

The tutor of [neuralgrad.com](https://neuralgrad.com), a course about AI for beginners. It runs in the learner’s browser with [WebLLM](https://github.com/mlc-ai/web-llm) and WebGPU, so questions never leave the computer. The download is about 916 MB.

## What was changed

This is [Qwen3-1.7B](https://huggingface.co/Qwen/Qwen3-1.7B) by the Qwen team, in the 4-bit version for browsers by MLC ([Qwen3-1.7B-q4f16_1-MLC](https://huggingface.co/mlc-ai/Qwen3-1.7B-q4f16_1-MLC)). We changed one thing: the vocabulary was cut to 98,304 entries. English and code pieces stayed, and many pieces of other languages were removed. The model was not trained further.

`lib.wasm` is MLC’s program for this model, adjusted to the smaller vocabulary. It belongs to WebLLM 0.2.89.

## Limits

- Use it in English. Other languages work worse than in the original.
- It needs a browser with WebGPU and `shader-f16`.
- It is a small model and can be wrong, so compare its answers with the lesson.

## License

Apache 2.0, like Qwen3. See `LICENSE`.
