# One Image: A Friendly Robot Trying to Bake Bread

[![make.fun bounty](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)

![rank](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/aoran5569-svg/makefun-robot-bread/rank.svg)

![reward](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/aoran5569-svg/makefun-robot-bread/reward.svg)

Entry for the make.fun bounty "One Image: A Friendly Robot Trying to Bake Bread".

The program writes one square 1024x1024 picture to `/output/entry.png`: a tiny, earnest kitchen robot in a too-big flopped chef hat and apron, dusted in flour (including a flour handprint on the apron), tiptoeing on a wooden counter with eyes squeezed shut in pride while holding high a hilariously lopsided sourdough loaf — one side huge and domed, the other flat and drooping — almost as big as itself, steam still curling off it. One clear comic idea, warm morning kitchen light, uncluttered staging.

## Files

- `main.ts` — the entry (Node 22, TypeScript run as-is, no dependencies). It copies the bundled picture to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`) and enforces the gate's byte cap (at most 1 MiB) before writing.
- `entry.png` — the bundled picture asset (1024x1024 PNG, 376,491 bytes) that `main.ts` reads and copies.
- `LICENSE` — MIT license.
- `README.md` — this file.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
ls -la /tmp/out/entry.png
```

As the grader runs it (from the unpacked kit, read-only copy of this repository at `/bot`):

```sh
node /bot/main.ts   # with MAKEFUN_OUTPUT_DIR=/output
```

## How the picture was built

The scene was designed around the judge's order of criteria: on-subject first (tiny robot, flour, proudly held lopsided sourdough, all readable at a glance), then one clean comic beat (the loaf's drooping flat side against the robot's puffed-up pride), then character charm (closed happy eyes, rosy cheek lights, tiptoe stance, flour handprint), then clarity (single centered subject, softly blurred kitchen) and finish (warm golden/teal animated-film light). The image was generated with an AI image model from a written prompt describing exactly that scene, then converted to a 1024x1024 PNG and palette-quantized to 256 colours so it sits well under the 1 MiB gate (376,491 bytes) while keeping the subject crisp. See `../research.md` for the full process. Prepared 2026-12-17 for batch approval.
