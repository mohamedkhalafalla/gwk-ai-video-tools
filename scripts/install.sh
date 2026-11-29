#!/bin/bash
# تسطيب كل الأدوات مرة واحدة على الماك (Apple Silicon: M1 وما بعده).
# Usage: bash scripts/install.sh
#
# بيعمل:
#   1. ffmpeg و node و uv من Homebrew (لو مش موجودين)
#   2. فولدر الأدوات الثابت (~/gwk-reel-tools أو REEL_TOOLS لو متغيّر):
#        venv/                      Python فيه torch و opencv و mlx-whisper
#        RobustVideoMatting-master/ كود شيل الخلفية
#        rvm_resnet50.pth           وزن الموديل (~105 MB)
#   3. بيقولك لو Claude Code مش متسطب
# آمن تشغّليه أكتر من مرة: أي حاجة موجودة بيعدّيها.
set -euo pipefail
T="${REEL_TOOLS:-$HOME/gwk-reel-tools}"

[ "$(uname -s)" = Darwin ] && [ "$(uname -m)" = arm64 ] || { echo "الاسكريبت ده متجرب على ماك M1 وما بعده بس."; exit 1; }

# 1. Homebrew packages
command -v brew >/dev/null || {
  echo "Homebrew مش متسطب. سطّبيه الأول من https://brew.sh وبعدين شغّلي الاسكريبت تاني:"
  echo '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"'
  exit 1
}
for p in ffmpeg node uv; do
  command -v "$p" >/dev/null && echo "✓ $p" || { echo "→ brew install $p"; brew install "$p"; }
done

# 2. RobustVideoMatting: الكود والوزن من صفحة المشروع الرسمية على GitHub
mkdir -p "$T"
if [ ! -f "$T/RobustVideoMatting-master/model/model.py" ]; then
  echo "→ RVM code"
  curl -fL -o "$T/rvm.zip" https://github.com/PeterL1n/RobustVideoMatting/archive/refs/heads/master.zip
  unzip -q -o "$T/rvm.zip" -d "$T" && rm "$T/rvm.zip"
fi
if [ ! -f "$T/rvm_resnet50.pth" ]; then
  echo "→ RVM weights (~105 MB)"
  curl -fL -o "$T/rvm_resnet50.pth" https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_resnet50.pth
fi

# Python venv: torch (بيستخدم كارت الماك MPS) + opencv + mlx-whisper (~1 GB أول مرة)
if [ ! -x "$T/venv/bin/python" ]; then
  echo "→ Python venv"
  uv venv "$T/venv" --python 3.12
  uv pip install --python "$T/venv/bin/python" torch torchvision opencv-python-headless numpy mlx-whisper
fi
"$T/venv/bin/python" -I -c "import torch, cv2, mlx_whisper; print('✓ torch', torch.__version__, '| MPS', torch.backends.mps.is_available())"

# 3. Claude Code
command -v claude >/dev/null && echo "✓ claude" || {
  echo "Claude Code مش متسطب. سطّبيه بالأمر ده وبعدين اكتبي claude في التيرمينال:"
  echo "curl -fsSL https://claude.ai/install.sh | bash"
}

echo
echo "الأدوات جاهزة في: $T"
echo "الخطوة الجاية: bash scripts/new_reel.sh <اسم-الريل>"
