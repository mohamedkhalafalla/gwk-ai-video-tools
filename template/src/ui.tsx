import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT, NAVY_BG, Tone, navyA, whiteA} from './theme';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Each scene is designed on a fixed timeline; SpeedContext stretches it to the scene's voice-over length.
export const SpeedContext = createContext(1);
export const useFrame = () => useCurrentFrame() * useContext(SpeedContext);

export const useSpr = (delay = 0, damping = 200) => {
  const frame = useFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping}});
};

// The scene's background tone, set by SCENE_LIST in Root.tsx. Shared pieces read it to flip colors on navy.
export const ToneContext = createContext<Tone>('white');
export const useDark = () => useContext(ToneContext) === 'navy';
export const ink = (dark: boolean) => (dark ? C.white : C.navy);
export const soft = (dark: boolean, a: number) => (dark ? whiteA(a) : navyA(a));

// Scene graphics live in the top ~1080px; the bottom belongs to the presenter and captions.
const CONTENT_SCALE = 0.76;

export const Stage: React.FC<{tone: Tone; children: React.ReactNode}> = ({tone, children}) => {
  const frame = useFrame();
  const enter = interpolate(frame, [0, 8], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <ToneContext.Provider value={tone}>
      <AbsoluteFill style={{background: tone === 'navy' ? NAVY_BG : C[tone], fontFamily: FONT, direction: 'rtl'}}>
        <AbsoluteFill style={{opacity: enter, transform: `scale(${CONTENT_SCALE * (1.03 - 0.03 * enter)})`, transformOrigin: '50% 0%'}}>{children}</AbsoluteFill>
      </AbsoluteFill>
    </ToneContext.Provider>
  );
};

// Fade + rise entrance. `out` fades the element away from that frame on.
export const Appear: React.FC<{delay?: number; y?: number; scaleFrom?: number; out?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({
  delay = 0,
  y = 40,
  scaleFrom = 1,
  out,
  style,
  children,
}) => {
  const frame = useFrame();
  const s = useSpr(delay);
  const exit = out === undefined ? 1 : interpolate(frame, [out, out + 10], [1, 0], clamp);
  return <div style={{opacity: s * exit, transform: `translateY(${(1 - s) * y}px) scale(${scaleFrom + (1 - scaleFrom) * s})`, ...style}}>{children}</div>;
};

// Latin run inside Arabic text.
export const Ltr: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{direction: 'ltr', display: 'inline-block'}}>{children}</span>;

// Centered headline at a fixed top; the one key word goes in <Hi>.
export const Headline: React.FC<{top: number; size?: number; children: React.ReactNode}> = ({top, size = 88, children}) => {
  const dark = useDark();
  return <div style={{position: 'absolute', top, left: 50, right: 50, textAlign: 'center', fontSize: size, fontWeight: 900, lineHeight: 1.2, color: ink(dark)}}>{children}</div>;
};
export const Hi: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: C.orange}}>{children}</span>;

export const Pill: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color, size = 64}) => {
  const dark = useDark();
  const bg = color ?? (dark ? C.cyan : C.navy);
  const fg = bg === C.cyan || bg === C.white ? C.navy : C.white;
  return <span style={{display: 'inline-block', background: bg, color: fg, borderRadius: 14, padding: '2px 26px', fontSize: size, fontWeight: 900, lineHeight: 1.3}}>{children}</span>;
};

export const Chip: React.FC<{on?: boolean; children: React.ReactNode; style?: React.CSSProperties}> = ({on, children, style}) => {
  const dark = useDark();
  return (
    <div
      style={{
        padding: '14px 30px',
        borderRadius: 999,
        fontSize: 34,
        fontWeight: 800,
        background: on ? (dark ? C.cyan : C.navy) : dark ? whiteA(0.08) : C.white,
        color: on ? (dark ? C.navy : C.white) : ink(dark),
        border: `2px solid ${on ? 'transparent' : soft(dark, dark ? 0.2 : 0.15)}`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Panel: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => {
  const dark = useDark();
  return (
    <div
      style={{
        background: dark ? whiteA(0.06) : C.white,
        border: `2px solid ${soft(dark, dark ? 0.14 : 0.1)}`,
        boxShadow: dark ? 'none' : `0 16px 40px ${navyA(0.08)}`,
        borderRadius: 28,
        padding: '22px 30px',
        color: ink(dark),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Check: React.FC = () => (
  <svg width="48" height="48" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="11" fill={C.cyan} />
    <path d="M7 12.5 L10.5 16 L17 8.5" stroke={C.navy} strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// One checklist row; `right` replaces the check (e.g. a step number).
export const Row: React.FC<{text: React.ReactNode; delay: number; right?: React.ReactNode; hi?: boolean}> = ({text, delay, right, hi}) => (
  <Appear delay={delay} y={24} scaleFrom={0.95}>
    <Panel style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 18, ...(hi ? {borderColor: C.orange} : {})}}>
      <div style={{fontSize: 46, fontWeight: 800}}>{text}</div>
      {right ?? <Check />}
    </Panel>
  </Appear>
);

// Text that types itself between two frames, with a blinking caret.
export const Typed: React.FC<{text: string; from: number; to: number}> = ({text, from, to}) => {
  const frame = useFrame();
  const dark = useDark();
  const n = Math.floor(interpolate(frame, [from, to], [0, text.length], clamp));
  return (
    <>
      {text.slice(0, n)}
      <span style={{opacity: frame % 16 < 8 ? 1 : 0, color: dark ? C.cyan : C.orange}}>|</span>
    </>
  );
};

// Number that counts up on the spoken number.
export const Counter: React.FC<{to: number; from: number; dur?: number; suffix?: string; size?: number}> = ({to, from, dur = 20, suffix = '', size = 220}) => {
  const frame = useFrame();
  const v = Math.round(interpolate(frame, [from, from + dur], [0, to], clamp));
  return <div style={{fontSize: size, fontWeight: 900, color: C.orange, direction: 'ltr', lineHeight: 1}}>{v}{suffix}</div>;
};

// A real logo (public/logos) on a white rounded tile so monochrome marks read on any background.
export const LogoTile: React.FC<{src: string; size: number; bg?: string}> = ({src, size, bg = C.white}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.24, background: bg, border: `2px solid ${navyA(0.12)}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
    <Img src={staticFile(src)} style={{width: size * 0.64, height: size * 0.64}} />
  </div>
);

// Dark app / GitHub window that stays navy on every background.
export const AppWindow: React.FC<{url: string; children: React.ReactNode}> = ({url, children}) => (
  <div style={{background: C.navy, borderRadius: 28, overflow: 'hidden', direction: 'ltr', textAlign: 'left', color: C.white, boxShadow: `0 30px 70px ${navyA(0.25)}`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '18px 26px', borderBottom: `2px solid ${whiteA(0.12)}`}}>
      {[C.orange, C.peach, C.cyan].map((c) => (
        <div key={c} style={{width: 18, height: 18, borderRadius: 9, background: c}} />
      ))}
      <div style={{fontSize: 25, color: whiteA(0.55), marginLeft: 14}}>{url}</div>
    </div>
    <div style={{padding: '30px 36px 40px'}}>{children}</div>
  </div>
);

// Isolate mixed Arabic/English words so trailing punctuation stays on the RTL end.
const splitPunct = (w: string) => {
  const m = w.match(/^(.*?)([.،,:؟?!…]*)$/);
  return (
    <>
      <bdi dir="auto">{m ? m[1] : w}</bdi>
      {m ? m[2] : ''}
    </>
  );
};

// Word-by-word kinetic caption, two words at a time, left of the presenter's face.
export const Caption: React.FC<{text: string; times: number[]; from: number; until: number; dark?: boolean; chunk?: number}> = ({text, times, from, until, dark, chunk = 2}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= until) return null;
  // Keep multi-word English names together ("Grok Bot") and space «و» off a Latin word so it doesn't fuse visually.
  const words = text
    .replace(/([A-Za-z][\w.]*) (?=[A-Za-z])/g, '$1 ')
    .replace(/و(?=[A-Za-z])/g, 'و ')
    .split(' ');
  let cur = 0;
  times.forEach((t, i) => {
    if (frame >= t) cur = i;
  });
  const c = Math.floor(cur / chunk);
  const slice = words.slice(c * chunk, c * chunk + chunk);
  const base = dark ? C.white : C.navy;
  const accent = dark ? C.cyan : C.orange;
  // Shrink long pairs (e.g. «الـ presentation») so they stay inside the 520px caption box.
  const chars = slice.join(' ').length;
  const fontSize = chars > 10 ? Math.max(44, Math.round((70 * 10) / chars)) : 70;
  return (
    <div
      style={{
        position: 'absolute',
        top: 1230,
        left: 30,
        width: 520,
        textAlign: 'center',
        direction: 'rtl',
        fontFamily: FONT,
        fontWeight: 900,
        fontSize,
        textShadow: dark ? `0 4px 24px ${navyA(0.8)}` : `0 4px 24px ${whiteA(0.9)}`,
        lineHeight: 1.4,
      }}
    >
      {slice.map((w, i) => {
        const gi = c * chunk + i;
        const active = gi === cur;
        const pop = active ? interpolate(frame - times[gi], [0, 5], [1.14, 1], {extrapolateRight: 'clamp'}) : 1;
        return (
          <span key={gi} style={{display: 'inline-block', direction: 'rtl', unicodeBidi: 'isolate', margin: '0 9px', color: active ? accent : base, opacity: gi <= cur ? 1 : 0.22, transform: `scale(${pop})`}}>
            {splitPunct(w)}
          </span>
        );
      })}
    </div>
  );
};
