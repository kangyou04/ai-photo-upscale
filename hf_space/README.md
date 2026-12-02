---
title: AI 사진 업스케일
emoji: 🔍
colorFrom: green
colorTo: blue
sdk: gradio
sdk_version: 6.27.0
python_version: '3.12.12'
app_file: app.py
startup_duration_timeout: 30m
short_description: AI 사진 보정 및 2배·4배 이미지 업스케일링
license: mit
models:
  - kandinskylab/Kandinsky-ImageSR-2.0
---

# AI 사진 업스케일

Choose ×1 (Enhance) to keep the input resolution, or upscale by ×2 or ×4.
The left preview shows the input for ×1 and bicubic interpolation for ×2 and ×4.
Creativity ranges from 0 to 8, with level 4 as the default at every scale.
The ×1 default timestep is 0.05. The demo caps the output at 8192 pixels
on the longest side and warns before resizing oversized inputs.

Click **Inspect details** below the result. Drag the shared crop on
either preview to compare the same image region side by side. Adjust the crop
size or select **1:1** for a pixel-scale view.

The demo uses BF16 with baked modulation. Mount the
`kandinskylab/Kandinsky-ImageSR-2.0` bundle at `/models/kandinsky-imagesr`.
`ISR_MODEL_PATH` can point to a different local bundle with ×1 support.
If the mount has no compatible bundle, the app downloads the model
from the Hub. `ISR_MODEL_REVISION` selects the download revision.
The demo selects CUDA, then MPS, then CPU. Set `ISR_DEVICE` to choose a device explicitly.

[BF16 model](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0)
· [GGUF Q8_0 for local inference](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0-GGUF)
· [INT8 ConvRot](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0-INT8-ConvRot)
· [ComfyUI node](https://registry.comfy.org/nodes/kandinsky-imagesr)

For video upscaling, see **Kandinsky 6.0 Video Super-Resolution**.
[Demo](https://huggingface.co/spaces/kandinskylab/Kandinsky-6.0-VSR-Demo) · [Model](https://huggingface.co/kandinskylab/Kandinsky-6.0-VSR-2.0-distilled2steps-Diffusers) · [GitHub](https://github.com/kandinskylab/kandinsky-video-sr)

For ComfyUI, install **Kandinsky ImageSR 2.0** from Manager or run
`comfy node registry-install kandinsky-imagesr`. [Setup and example workflow](https://github.com/kandinskylab/kandinsky-image-sr/tree/main/comfyui).

## H100 model benchmarks

Standalone pipeline on a 1024 × 1024 input with 25% overlap, compiled DiT
and VAE decoder, and FlashAttention-3. Measurements used `t = 0.025` at ×1
and Creativity 4 at ×2 and ×4. Timing is the median of three warmed runs
before PNG export.

| Weights | ×1 | ×2 | ×4 |
|---|---:|---:|---:|
| BF16 with baked modulation | 0.172 s | 1.46 s | 4.04 s |
| GGUF Q8_0 | 0.178 s | 1.52 s | 4.25 s |

In the same compiled BF16 configuration, a paired 2K → 8K ×4 run took
19.56 s on one H100 and 11.88 s on two H100s.

## Deploy

From the source repository, run `python scripts/package-space.py <new-directory>`.
Upload the contents of that directory to the root of a Gradio Space with ZeroGPU
hardware. At startup, the app downloads the pinned model revision from the Hub.

The pipeline and app source are covered by the included MIT license. The
bundled VAE in the [model release](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0#license)
originates from [FLUX.1-schnell](https://huggingface.co/black-forest-labs/FLUX.1-schnell)
under Apache 2.0. Model weights are fetched at runtime.
The Earthrise photograph is credited to NASA / Bill Anders, Apollo 8
([AS08-14-2383](https://images.nasa.gov/details/as08-14-2383)).
