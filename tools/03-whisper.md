# Whisper

**بيعمل إيه:** يحوّل صوتك لكلام مكتوب، ومع كل كلمة الثانية اللي اتقالت فيها. ده اللي بيخلي الكابشن يطلع مع صوتك بالظبط.
بنستخدم **mlx-whisper** (نسخة Whisper لماك M1 وما بعده) بموديل `large-v3-turbo`.

**السعر:** مجاني، وبيشتغل على جهازك من غير نت (أول مرة بس بينزّل الموديل ~1.5 GB).

## التسطيب

`scripts/install.sh` بيسطبه في `~/gwk-reel-tools/venv`. لوحده:
```bash
uv venv ~/gwk-reel-tools/venv --python 3.12
```
```bash
uv pip install --python ~/gwk-reel-tools/venv/bin/python mlx-whisper
```

## الأوامر اللي هتكتبيها

**تفريغ سريع لملف SRT** (ينفع لأي برنامج مونتاج)
```bash
~/gwk-reel-tools/venv/bin/mlx_whisper voice16k.wav --model mlx-community/whisper-large-v3-turbo --language ar --word-timestamps True --max-words-per-line 2 -f srt
```
`--max-words-per-line 2` بيخلي كل كابشن كلمتين.

**تفريغ لـ words.ts بتاع الريل** (ده اللي prep.sh بيعمله)
```bash
~/gwk-reel-tools/venv/bin/python -I scripts/transcribe.py voice16k.wav ~/Desktop/first-reel/src/words.ts 40 "Claude, Claude Code"
```
- `40`: طول الفيديو بالثواني.
- آخر جزء: الأسماء الإنجليزي اللي في كلامك، عشان يكتبها صح.

## بعد التفريغ: المراجعة اليدوية

Whisper ضعيف في المصري وفي أسماء البراندات. في `src/words.ts`:
- صلّحي كل كلمة، و**سيبي الأرقام زي ما هي** (دي التوقيت).
- الأرقام تتكتب أرقام: `12` و `20%`.
- الكلام الإنجليزي يتكتب إنجليزي: `Claude` مش `كلود`.
- كل سطر في الملف = فكرة واحدة = بيتبني عليه مشهد.

شكل السطر:
```ts
[['الـ', 0.0], ['AI', 0.3], ['مش', 0.8], ['هيعرف', 1.1], ['شكلك', 1.6]],
```
