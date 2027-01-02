---
license: apache-2.0
base_model: TelegramMessenger/TinyASR
language:
- en
- ru
- uk
library_name: tinyasr
pipeline_tag: automatic-speech-recognition
tags:
- tinyasr
- on-device
- webassembly
---

# TinyASR for the tutor of NeuralGrad

The tutor of [neuralgrad.com](https://neuralgrad.com), a course about AI for beginners, uses this model to turn spoken questions into text. It runs in the learner’s browser, so the recording never leaves the device.

These are **unchanged copies** of two files from [TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR), commit `688bb32`. All credit belongs to its authors. To use the model in your own project, please take it from there: it has 75 languages and the documentation.

| File | What it is |
|---|---|
| `en-ru-uk.tzf.gz` | TinyASR for English, Russian and Ukrainian (model version 10) |
| `silero_vad.onnx.gz` | [Silero VAD](https://github.com/snakers4/silero-vad), which finds the speech in a recording (MIT) |

## License

Apache 2.0, like TinyASR (see `LICENSE`). Silero VAD is under the MIT license. TinyASR was trained mainly on [YODAS v3](https://huggingface.co/datasets/espnet/yodas3) (CC BY 3.0).
