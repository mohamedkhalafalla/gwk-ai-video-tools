# RobustVideoMatting (RVM)

**بيعمل إيه:** يشيل الخلفية من وراكي في الفيديو، فريم فريم، من غير green screen. الناتج فيديو شفاف (`presenter.webm`) بيتحط تحت يمين في الريل فوق المشاهد.

**السعر:** مجاني ومفتوح المصدر ([GitHub](https://github.com/PeterL1n/RobustVideoMatting)). بيشتغل على كارت الماك (MPS).

## التسطيب

`scripts/install.sh` بيعمل ده. لوحده:

**الكود**
```bash
mkdir -p ~/gwk-reel-tools && cd ~/gwk-reel-tools
```
```bash
curl -fL -o rvm.zip https://github.com/PeterL1n/RobustVideoMatting/archive/refs/heads/master.zip && unzip -q rvm.zip && rm rvm.zip
```

**وزن الموديل** (~105 MB)
```bash
curl -fL -o ~/gwk-reel-tools/rvm_resnet50.pth https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_resnet50.pth
```

**مكتبات Python**
```bash
uv pip install --python ~/gwk-reel-tools/venv/bin/python torch torchvision opencv-python-headless numpy
```

## الأوامر اللي هتكتبيها

`matte_rvm.py` بياخد فيديو 1080×1920 ويطلّع صور شفافة، و ffmpeg بيجمعهم في فيديو.

**1. حوّلي الفيديو لمقاس الريل الأول**
```bash
ffmpeg -i my-video.mov -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30" -c:v libx264 -crf 14 -an vertical.mp4
```

**2. شيلي الخلفية** (حوالي 3 دقايق لكل 40 ثانية)
```bash
~/gwk-reel-tools/venv/bin/python -I scripts/matte_rvm.py ~/gwk-reel-tools/RobustVideoMatting-master vertical.mp4 ~/gwk-reel-tools/rvm_resnet50.pth | ffmpeg -f rawvideo -pix_fmt rgba -s 720x1280 -r 30 -i - -c:v libvpx-vp9 -pix_fmt yuva420p -crf 24 -b:v 0 presenter.webm
```

## إزاي تصوّري عشان يطلع نضيف

- حيطة سادة وراكي، ومن غير حاجات بتتحرك.
- النور من قدامك (شباك أو لمبة)، مش من وراكي.
- الموبايل طولي وثابت، والكادر من الوسط لفوق.
- لبس لونه مختلف عن الحيطة.

`prep.sh` بيعمل صورة `stills/matte-qa.png`: 4 لقطات منك على خلفية برتقاني. لو فيها بقع أو جزء من الشعر اتقص، هتبان فيها.
