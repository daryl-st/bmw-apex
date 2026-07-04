#!/usr/bin/env bash
set -euo pipefail

SRC="bmw-xm-2023/source/BMW XM - 2023 .glb"
OUT="public/models/bmw-xm-2023.glb"

# Safe pipeline: compress textures + Draco, but keep scene hierarchy (no join/flatten/simplify).
gltf-transform optimize "$SRC" "$OUT" \
  --compress draco \
  --join false \
  --flatten false \
  --simplify false \
  --texture-compress webp

# Remove accidental heavyweight copies
rm -f public/models/bmw-xm-2023-raw.glb public/models/bmw-xm-2023-temp.glb

ls -lah "$OUT"
