#!/bin/bash
# مشروع ريل جديد من التمبليت.
# Usage: bash scripts/new_reel.sh <slug> [parent folder, default ~/Desktop]
# مثال:  bash scripts/new_reel.sh leads   →   ~/Desktop/leads-reel
set -euo pipefail
SLUG="$1"; PARENT="${2:-$HOME/Desktop}"
REPO="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$PARENT/$SLUG-reel"
[ -e "$DEST" ] && { echo "موجود قبل كده: $DEST"; exit 1; }
cp -R "$REPO/template" "$DEST"
mkdir -p "$DEST/out" "$DEST/stills"

# أول مرة بس: npm install (~1 دقيقة). المرات الجاية بينسخ node_modules من آخر ريل (نسخة APFS مبتاخدش مساحة).
LAST=$(ls -dt "$PARENT"/*-reel/node_modules/remotion 2>/dev/null | grep -v "^$DEST/" | head -1 || true)
if [ -n "$LAST" ]; then
  cp -cR "$(dirname "$LAST")" "$DEST/node_modules" && echo "node_modules: نسخة من $(dirname "$LAST")"
else
  (cd "$DEST" && npm install)
fi

# Chrome اللي Remotion بيرسم بيه: نسخة واحدة في ~/Library/Caches (على الـ Desktop بيقع).
C="$HOME/Library/Caches/remotion-chrome"
if [ ! -x "$C/chrome-headless-shell-mac-arm64/chrome-headless-shell" ]; then
  (cd "$DEST" && npx remotion browser ensure)
  mkdir -p "$C" && cp -R "$DEST/node_modules/.remotion/chrome-headless-shell/mac-arm64/chrome-headless-shell-mac-arm64" "$C/"
fi
echo "$DEST"
