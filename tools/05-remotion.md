# Remotion

**بيعمل إيه:** الفيديو بيتكتب كود (React) بدل ما يتعمل مونتاج بإيدك. كل مشهد ملف، والأنيميشن أرقام. فـ Claude يقدر يكتب المشاهد ويغيّرها، وكل ريل بيطلع بنفس الستايل.

**السعر:** مجاني للأفراد والشركات الصغيرة. الشركات الكبيرة محتاجة رخصة ([remotion.pro/license](https://www.remotion.pro/license)).

## التسطيب

محتاجة Node.js:
```bash
brew install node
```
والباقي `new_reel.sh` بيعمله (npm install جوه فولدر الريل).

لو عايزة مشروع Remotion فاضي من الصفر بدل التمبليت:
```bash
npx create-video@latest
```

## التمبليت من جوه

| الملف | فيه إيه |
|---|---|
| `src/theme.ts` | **الألوان والخط.** غيّري الـ HEX هنا بس |
| `src/words.ts` | الكلام بتوقيت كل كلمة (من Whisper، بعد مراجعتك) |
| `src/scenes.tsx` | المشاهد: Hook, Point, Tool, Steps, Compare, CTA |
| `src/Root.tsx` | ترتيب المشاهد (`SCENE_LIST`)، الكابشن، ومكانك تحت يمين |
| `src/cover.tsx` | الكفر |
| `src/ui.tsx` | القطع الصغيرة: الكابشن، اللوجو، الكروت |
| `public/` | `voice.m4a` و `presenter.webm` واللوجوهات |

ترتيب المشاهد في `Root.tsx`:
```ts
// [المشهد, طوله بالفريمات, أول سطر, آخر سطر, لون الخلفية]
[HookScene, 90, 0, 0, 'navy'],
[PointScene, 100, 1, 1, 'white'],
```
كل مشهد بيتمط لوحده على طول صوت السطور بتاعته.

## الأوامر اللي هتكتبيها

ادخلي فولدر الريل الأول:
```bash
cd ~/Desktop/first-reel
```

**تفرّجي على الريل في المتصفح وانتي بتعدّلي** (بيتحدّث لوحده مع كل تعديل)
```bash
npm run studio
```

**صورة لكل المشاهد قبل الـ render** (أسرع بكتير)
```bash
bash ~/Desktop/gwk-ai-video-tools/scripts/sheet.sh .
```

**الـ render النهائي** (الريل + الكفر + التشيك)
```bash
bash ~/Desktop/gwk-ai-video-tools/scripts/render.sh .
```

**أو من غير الاسكريبت**
```bash
npx remotion render src/index.ts GWKReel out/reel.mp4 --codec=h264
```
```bash
npx remotion still src/index.ts Cover out/cover.png
```

## اللوجوهات

اللوجو الحقيقي بس، مش رسمة شبهه. حطيه SVG في `public/logos/`. مصادر:
- [simpleicons.org](https://simpleicons.org): لوجوهات البراندات المشهورة.
- [lobehub icons](https://lobehub.com/icons): لوجوهات أدوات الـ AI.
