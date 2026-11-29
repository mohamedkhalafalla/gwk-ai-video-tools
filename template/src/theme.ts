import {loadFont} from '@remotion/google-fonts/Cairo';

// Cairo is a working proposal, not the approved brand font.
export const {fontFamily: FONT} = loadFont('normal', {
  weights: ['400', '600', '700', '800', '900'],
  subsets: ['arabic', 'latin'],
});

// Exact Grow With Khalaf palette (grow-with-khalaf references/brand.md). Do not add new HEX codes.
export const C = {
  navy: '#00273C',
  cyan: '#16ECED',
  ice: '#D2FFFF',
  orange: '#FF660F',
  peach: '#FAD9C6',
  white: '#FFFFFF',
};

// Tints are derived from the palette only.
export const navyA = (a: number) => `rgba(0, 39, 60, ${a})`;
export const whiteA = (a: number) => `rgba(255, 255, 255, ${a})`;
export const cyanA = (a: number) => `rgba(22, 236, 237, ${a})`;
export const orangeA = (a: number) => `rgba(255, 102, 15, ${a})`;

// Brand navy stage: navy base, soft cyan glow in the top corner, faint dot grid.
export const NAVY_BG = `radial-gradient(${whiteA(0.07)} 2px, transparent 2px) 0 0 / 44px 44px, radial-gradient(circle at 92% 4%, ${cyanA(0.24)} 0%, transparent 42%), ${C.navy}`;

export type Tone = 'white' | 'ice' | 'peach' | 'navy';
