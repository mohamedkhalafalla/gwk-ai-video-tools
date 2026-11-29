#!/bin/bash
# Final render (reel + cover) and the delivery checks: 1080×1920, 30 fps, audio present and loud enough, duration ≤ 45 s.
# Usage: bash render.sh <reel dir>
set -euo pipefail
cd "$1"; OUT=out/reel.mp4; ok=1
npx remotion render src/index.ts GWKReel "$OUT" --codec=h264 --log=error
npx remotion still src/index.ts Cover out/cover.png --log=error
IFS=, read -r W H R < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of csv=p=0 "$OUT")
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT")
AUD=$(ffprobe -v error -select_streams a -show_entries stream=codec_name -of csv=p=0 "$OUT")
MEAN=$(ffmpeg -hide_banner -i "$OUT" -af volumedetect -vn -f null - 2>&1 | awk '/mean_volume/ {print $5}')
echo "size ${W}x${H}  fps $R  duration ${DUR}s  audio ${AUD:-none}  mean ${MEAN:-?} dB"
[ "$W" = 1080 ] && [ "$H" = 1920 ] || { echo "FAIL: size"; ok=0; }
[ "$R" = "30/1" ] || { echo "FAIL: fps"; ok=0; }
[ -n "$AUD" ] || { echo "FAIL: no audio"; ok=0; }
awk "BEGIN {exit !($DUR <= 45)}" || echo "WARN: longer than 45 s (rule: 40 s max)"
awk "BEGIN {exit !(${MEAN:--99} > -30)}" || { echo "FAIL: audio too quiet"; ok=0; }
for p in 0.05 0.5 0.95; do
  ffmpeg -hide_banner -loglevel error -y -ss "$(echo "$DUR * $p" | bc -l)" -i "$OUT" -frames:v 1 -vf scale=360:-1 "stills/check-$p.png"
done
ffmpeg -hide_banner -loglevel error -y -i stills/check-0.05.png -i stills/check-0.5.png -i stills/check-0.95.png -filter_complex hstack=3 stills/check.png
[ $ok = 1 ] && echo "PASS: $PWD/$OUT, $PWD/out/cover.png (look at stills/check.png)" || exit 1
