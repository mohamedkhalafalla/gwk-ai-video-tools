#!/bin/bash
# Recording → public/voice.m4a, src/words.ts (Whisper draft), public/presenter.webm (RVM cutout), cover frame candidates + matte QA sheet.
# Usage: bash prep.sh "<video>" <reel dir> ["names, terms to bias Whisper's spelling"]
# Takes ~4 min for 40 s of video (RVM is the slow part); run it in the background.
set -euo pipefail
VIDEO="$1"; REEL="$2"; BIAS="${3:-Claude, Claude Code}"
HERE="$(cd "$(dirname "$0")" && pwd)"
T="${REEL_TOOLS:-$HOME/gwk-reel-tools}"; PY="$T/venv/bin/python"
[ -x "$PY" ] || { echo "شغّلي scripts/install.sh الأول"; exit 1; }
W="$REEL/.work"; mkdir -p "$W" "$REEL/public" "$REEL/stills"
q() { ffmpeg -hide_banner -loglevel error -y "$@"; }

# Vertical 1080×1920 at 30 fps (phones often record 60 fps; RVM output is written as 30 fps).
q -i "$VIDEO" -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30" -c:v libx264 -crf 14 -an "$W/src1080.mp4"
q -i "$VIDEO" -vn -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k "$REEL/public/voice.m4a"
q -i "$VIDEO" -vn -ac 1 -ar 16000 "$W/voice16k.wav"
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$W/src1080.mp4")
echo "video: ${DUR}s"

# Transcript first, so proofreading can start while RVM runs.
"$PY" -I "$HERE/transcribe.py" "$W/voice16k.wav" "$REEL/src/words.ts" "$DUR" "$BIAS"

echo "RVM matting…"
"$PY" -I "$HERE/matte_rvm.py" "$T/RobustVideoMatting-master" "$W/src1080.mp4" "$T/rvm_resnet50.pth" \
  | q -f rawvideo -pix_fmt rgba -s 720x1280 -r 30 -i - -c:v libvpx-vp9 -pix_fmt yuva420p -crf 24 -b:v 0 "$REEL/public/presenter.webm"

# Cover candidates (alpha kept via the libvpx decoder) and a matte QA strip over orange to expose holes and specks.
i=0
for p in 0.15 0.35 0.55 0.75; do
  i=$((i + 1)); t=$(echo "$DUR * $p" | bc -l)
  q -c:v libvpx-vp9 -ss "$t" -i "$REEL/public/presenter.webm" -frames:v 1 "$REEL/public/cover-presenter-$i.png"
  q -f lavfi -i "color=0xFF660F:s=720x1280" -i "$REEL/public/cover-presenter-$i.png" -filter_complex overlay -frames:v 1 "$W/qa-$i.png"
done
q -i "$W/qa-1.png" -i "$W/qa-2.png" -i "$W/qa-3.png" -i "$W/qa-4.png" -filter_complex "hstack=4,scale=1440:-1" "$REEL/stills/matte-qa.png"
cp "$REEL/public/cover-presenter-2.png" "$REEL/public/cover-presenter.png"
echo "done: voice.m4a, presenter.webm, src/words.ts, cover-presenter-1..4.png, stills/matte-qa.png"
