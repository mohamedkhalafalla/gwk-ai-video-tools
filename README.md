<p align="center"><a href="https://mohamedkhalafalla.github.io/gwk-ai-video-tools/"><img src="docs/assets/og.png" alt="أدوات الريل بالـ AI · Grow With Khalaf" width="720"></a></p>

# أدوات الريل بالـ AI: Grow With Khalaf

دي الأدوات اللي بتعمل الريل من فيديو متسجل بالموبايل لحد ريل جاهز، ومع كل أداة الأوامر اللي بتتكتب في التيرمينال.

**الصفحة بالشرح كامل وزرار نسخ لكل أمر:** https://mohamedkhalafalla.github.io/gwk-ai-video-tools/

الريبو ده تابع لسيشن **«صناعة المحتوى بـ Claude»** من Grow With Khalaf، والأدوات دي هي اللي في سلايد 27.

> متجرب على **ماك M1 وما بعده** بس. Whisper هنا (mlx-whisper) بيشتغل على Apple Silicon بس.

## الأدوات

| الأداة | بتعمل إيه | السعر | الشرح |
|---|---|---|---|
| **Claude Code** | بيقرا الملفات وبيشغّل الأوامر، وبيكتب المشاهد | باشتراك Claude | [tools/01-claude-code.md](tools/01-claude-code.md) |
| **ffmpeg** | يقص ويحوّل الفيديو، يطلّع الصوت، يظبط علوّه | مجاني | [tools/02-ffmpeg.md](tools/02-ffmpeg.md) |
| **Whisper** | يفرّغ الصوت بتوقيت كل كلمة (للكابشن) | مجاني | [tools/03-whisper.md](tools/03-whisper.md) |
| **RobustVideoMatting** | يشيل الخلفية من وراكي من غير green screen | مجاني | [tools/04-rvm.md](tools/04-rvm.md) |
| **Remotion** | الأنيميشن والمشاهد بالكود، وبيطلّع الـ MP4 | مجاني للأفراد | [tools/05-remotion.md](tools/05-remotion.md) |
| **Runway** | يحرّك الشخصية الكرتون بدل ما تظهري بوشك | بفلوس | [tools/06-runway.md](tools/06-runway.md) |

## من الصفر لريل في 5 أوامر

افتحي **Terminal** واكتبي الأوامر دي واحد واحد.

**1. نزّلي الريبو على الديسكتوب** (مرة واحدة)
```bash
git clone https://github.com/mohamedkhalafalla/gwk-ai-video-tools.git ~/Desktop/gwk-ai-video-tools
```
وادخلي فيه (أول مرة في كل تيرمينال):
```bash
cd ~/Desktop/gwk-ai-video-tools
```
> لو الماك قالك إن git مش موجود، دوسي Install على الرسالة اللي هتطلع، أو نزّلي الريبو من زرار **Code ← Download ZIP** على GitHub.

**2. سطّبي كل الأدوات** (مرة واحدة، حوالي 10 دقايق ومحتاج نت كويس)
```bash
bash scripts/install.sh
```

**3. اعملي مشروع للريل** (مرة لكل ريل)
```bash
bash scripts/new_reel.sh first
```
ده بيعمل فولدر `~/Desktop/first-reel` فيه التمبليت.

**4. جهّزي الفيديو:** صوت، تفريغ، وشيل الخلفية (حوالي 4 دقايق لكل 40 ثانية)
```bash
bash scripts/prep.sh ~/Desktop/my-video.mov ~/Desktop/first-reel "Claude, Claude Code"
```
آخر جزء بين العلامتين هو الأسماء الإنجليزي اللي في كلامك، عشان Whisper يكتبها صح.

بعدها **راجعي الكلام بإيدك** في `~/Desktop/first-reel/src/words.ts`. دي أهم خطوة يدوية، لأن Whisper بيغلط في المصري وفي الأسماء. صلّحي الكلمات وسيبي الأرقام (التوقيت) زي ما هي.

**5. شوفي المشاهد، وبعدين اعملي render**
```bash
bash scripts/sheet.sh ~/Desktop/first-reel
```
```bash
bash scripts/render.sh ~/Desktop/first-reel
```
الريل بيطلع في `out/reel.mp4` والكفر في `out/cover.png`. الـ render بيتأكد إن المقاس 1080×1920 و 30 fps والصوت موجود ومسموع.

## أسهل طريقة: خلّي Claude Code يشغّلهم

مش لازم تكتبي الأوامر دي بإيدك. افتحي Claude Code جوه فولدر الريبو:
```bash
cd ~/Desktop/gwk-ai-video-tools && claude
```
وقوليله:
```
اقرا README.md وشغّل scripts/install.sh. بعدها اعمل ريل جديد اسمه first من الفيديو ده: ~/Desktop/my-video.mov
وقف بعد prep.sh عشان أراجع words.ts قبل المشاهد.
```

## إيه موجود فين

| المكان | فيه إيه |
|---|---|
| `scripts/` | الأوامر: install, new_reel, prep, sheet, render |
| `template/` | مشروع Remotion جاهز: الكابشن، مكانك تحت يمين، والمشاهد |
| `template/src/theme.ts` | **ألوانك والخط.** غيّري الـ HEX هنا بس |
| `tools/` | شرح كل أداة كملف لوحده |
| `docs/` | صفحة الشرح على GitHub Pages |
| `~/gwk-reel-tools/` | الأدوات بعد التسطيب (venv و RVM). تتسطب مرة واحدة |
| `~/Desktop/<اسم>-reel/` | فولدر لكل ريل |
| `~/.claude/skills/` | الـ Skills بتاعة Claude Code |

لو عايزة فولدر الأدوات في مكان تاني، اكتبي قبل أي أمر: `export REEL_TOOLS=~/مكان-تاني`.

## لو حاجة وقفت

| الرسالة | الحل |
|---|---|
| `command not found: brew` | سطّبي Homebrew من [brew.sh](https://brew.sh) وشغّلي install.sh تاني |
| `شغّلي scripts/install.sh الأول` | الأدوات مش متسطبة لسه |
| `Check failed` من Chrome وقت الـ render | شغّلي `new_reel.sh` مرة كمان، هو بيحط نسخة Chrome في المكان الصح |
| الخلفية فيها بقع أو الشعر اتقص | بصّي على `stills/matte-qa.png`. صوّري قدام حيطة سادة ونور من قدامك |
| `FAIL: audio too quiet` | الصوت واطي. اتسجلي أقرب للموبايل |

---

Grow With Khalaf · RobustVideoMatting و Whisper و Remotion و ffmpeg و Runway ملك أصحابهم، و install.sh بينزّل الأدوات المجانية من مصادرها الرسمية.
