#!/bin/bash
# Contact sheet: one small still every ~3 s of the reel → stills/sheet.png. Look at it before the full render.
# Usage: bash sheet.sh <reel dir> [seconds between stills, default 3]
set -euo pipefail
cd "$1"; STEP="${2:-3}"
TOTAL=$(npx remotion compositions src/index.ts 2>/dev/null | awk '$1 == "GWKReel" {print $4}')
[ -n "$TOTAL" ] || { echo "could not read GWKReel duration"; exit 1; }
rm -f stills/s_*.png; n=0
for ((f = 15; f < TOTAL; f += STEP * 30)); do
  n=$((n + 1)); npx remotion still src/index.ts GWKReel "stills/s_$(printf %02d $n).png" --frame=$f --scale=0.3 --log=error
done
COLS=$(( n < 6 ? n : 6 )); ROWS=$(( (n + COLS - 1) / COLS ))
ffmpeg -hide_banner -loglevel error -y -framerate 1 -i stills/s_%02d.png -vf "tile=${COLS}x${ROWS}:padding=6:color=white" -frames:v 1 stills/sheet.png
echo "stills/sheet.png ($n frames, every ${STEP}s)"
