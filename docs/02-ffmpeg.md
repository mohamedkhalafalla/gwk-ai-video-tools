# ffmpeg

**بيعمل إيه:** أي حاجة في الصوت والفيديو: يقص، يحوّل المقاس، يطلّع الصوت، يظبط علوّه، يدمج.
`prep.sh` و `render.sh` بيستخدموه من غير ما تكتبي حاجة. الأوامر دي لو عايزة تعملي حاجة لوحدك.

**السعر:** مجاني.

## التسطيب

```bash
brew install ffmpeg
```

## الأوامر اللي هتكتبيها

**تعرفي طول الفيديو ومقاسه**
```bash
ffprobe -v error -show_entries stream=width,height,r_frame_rate:format=duration -of default=nw=1 my-video.mov
```

**تقصي جزء** (من الثانية 5 لمدة 15 ثانية)
```bash
ffmpeg -ss 5 -i my-video.mov -t 15 -c:v libx264 -crf 18 -c:a aac clip.mp4
```

**تحوّلي أي فيديو لمقاس ريل 1080×1920 و 30 fps** (ده أول سطر في prep.sh)
```bash
ffmpeg -i my-video.mov -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30" -c:v libx264 -crf 14 -an vertical.mp4
```

**تطلّعي الصوت وتظبطي علوّه على مستوى إنستجرام** (-14 LUFS)
```bash
ffmpeg -i my-video.mov -vn -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k voice.m4a
```

**صوت للتفريغ** (Whisper عايز mono 16 kHz)
```bash
ffmpeg -i my-video.mov -vn -ac 1 -ar 16000 voice16k.wav
```

**تحطي موسيقى واطية تحت صوتك** (الموسيقى على 12% من علوّها)
```bash
ffmpeg -i voice.m4a -i music.mp3 -filter_complex "[1:a]volume=0.12[m];[0:a][m]amix=inputs=2:duration=first" -c:a aac voice-music.m4a
```

**تشيلي الخلفية الخضرا** (فيديو Runway) وتطلّعي فيديو شفاف لـ Remotion
```bash
ffmpeg -i runway.mp4 -vf "chromakey=0x00FF00:0.15:0.05,scale=720:1280,format=yuva420p" -c:v libvpx-vp9 -b:v 0 -crf 24 public/presenter.webm
```

**تاخدي صورة من ثانية معينة** (للكفر)
```bash
ffmpeg -ss 12 -i out/reel.mp4 -frames:v 1 frame.png
```

> لو مش فاكرة أمر، قولي لـ Claude Code اللي عايزاه («اقص من 0:05 لـ 0:20») وهو هيكتب أمر ffmpeg.
