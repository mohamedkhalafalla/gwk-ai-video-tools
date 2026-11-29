import React from 'react';
import {AbsoluteFill, Audio, Composition, Freeze, OffthreadVideo, Series, Still, staticFile, useCurrentFrame} from 'remotion';
import {Cover} from './cover';
import {CompareScene, CtaScene, HookScene, PointScene, StepsScene, ToolScene} from './scenes';
import {C, Tone, navyA} from './theme';
import {Caption, SpeedContext, Stage} from './ui';
import {SPEECH_END, VIDEO_END, WORDS} from './words';

const FPS = 30;
const s = (sec: number) => Math.round(sec * FPS);
const N = ' ';

// Glue «الـ / بـ» to the word after it so a two-word caption never splits them.
const LINES: [string, number][][] = WORDS.map((line) =>
  line.reduce<[string, number][]>((out, [w, t]) => {
    const prev = out[out.length - 1];
    if (prev && /ـ$/.test(prev[0])) prev[0] = `${prev[0]}${N}${w}`;
    else out.push([w, t]);
    return out;
  }, []),
);
const lineStart = (i: number) => (i < LINES.length ? LINES[i][0][1] : SPEECH_END);

// [scene, designed length in frames, first line, last line, background tone].
// Rhythm: navy hook → white / ice / peach (once) / navy alternating → navy CTA; never the same tone twice in a row.
const SCENE_LIST: [React.FC, number, number, number, Tone][] = [
  [HookScene, 90, 0, 0, 'navy'],
  [PointScene, 100, 1, 1, 'white'],
  [ToolScene, 120, 2, 2, 'ice'],
  [StepsScene, 120, 3, 3, 'white'],
  [CompareScene, 110, 4, 4, 'peach'],
  [CtaScene, 110, 5, 5, 'navy'],
];

// The end card holds ~1 s after the last word.
const END_HOLD = 1.0;
const SCENES = SCENE_LIST.map(([S, designed, first, last, tone]) => {
  const start = s(lineStart(first));
  const end = s(last + 1 < LINES.length ? lineStart(last + 1) : SPEECH_END + END_HOLD);
  return {S, designed, tone, start, frames: end - start};
});
const TOTAL = SCENES.reduce((a, x) => a + x.frames, 0);

// Navy scenes flip the caption colors and the presenter glow.
const useDarkFrame = () => {
  const frame = useCurrentFrame();
  return SCENES.some((x) => x.tone === 'navy' && frame >= x.start && frame < x.start + x.frames);
};

const Captions: React.FC = () => {
  const dark = useDarkFrame();
  return (
    <>
      {LINES.map((line, i) => (
        // Hold each line until the next one starts so captions never overlap or blink.
        <Caption key={i} text={line.map(([w]) => w).join(' ')} times={line.map(([, t]) => s(t))} from={s(lineStart(i))} until={i + 1 < LINES.length ? s(lineStart(i + 1)) : TOTAL} dark={dark} />
      ))}
    </>
  );
};

// Background-removed presenter (RobustVideoMatting resnet50), anchored bottom-right, waist-up.
// The recording ends before the end hold, so its last frame is frozen.
const Presenter: React.FC = () => {
  const dark = useDarkFrame();
  const frame = useCurrentFrame();
  const video = <OffthreadVideo src={staticFile('presenter.webm')} transparent muted style={{width: '100%', height: '100%'}} />;
  return (
    <div style={{position: 'absolute', left: 377, top: 888, width: 810, height: 1440, filter: dark ? 'drop-shadow(0 0 28px rgba(22, 236, 237, 0.35))' : `drop-shadow(0 20px 40px ${navyA(0.25)})`}}>
      {frame >= s(VIDEO_END) ? <Freeze frame={s(VIDEO_END) - 1}>{video}</Freeze> : video}
    </div>
  );
};

export const GWKReel: React.FC = () => (
  <AbsoluteFill style={{background: C.white}}>
    <Series>
      {SCENES.map(({S, designed, tone, frames}, i) => (
        <Series.Sequence key={i} durationInFrames={frames}>
          <SpeedContext.Provider value={designed / frames}>
            <Stage tone={tone}>
              <S />
            </Stage>
          </SpeedContext.Provider>
        </Series.Sequence>
      ))}
    </Series>
    <Presenter />
    <Captions />
    <Audio src={staticFile('voice.m4a')} />
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="GWKReel" component={GWKReel} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} defaultProps={{}} />
    <Still id="Cover" component={Cover} width={1080} height={1920} />
  </>
);
