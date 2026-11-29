// Placeholder. scripts/prep.sh overwrites this with Whisper word timings; proofread every word by hand, keep the timings.
// One inner array per spoken line: [word, start second]. Numbers as digits, English in Latin, multi-word names joined with \u00A0.
export const WORDS: [string, number][][] = [
  [['سطر', 0.0], ['الهوك', 0.4], ['هنا', 0.9]],
  [['السطر', 3.0], ['التاني', 3.4]],
  [['السطر', 6.0], ['التالت', 6.4]],
  [['السطر', 9.0], ['الرابع', 9.4]],
  [['السطر', 12.0], ['الخامس', 12.4]],
  [['اكتبلي', 15.0], ['في', 15.4], ['الكومنت', 15.6]],
];
export const SPEECH_END = 17.0;
export const VIDEO_END = 17.0;
