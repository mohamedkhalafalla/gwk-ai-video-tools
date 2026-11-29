# Word-timed draft of src/words.ts from the voice (Apple Silicon, mlx-whisper large-v3-turbo).
# Usage: python -I transcribe.py voice16k.wav <reel>/src/words.ts <video seconds> ["names, terms to bias spelling"]
# Whisper is weak on Egyptian Arabic and brand names: trust the timings, proofread every word by hand.
import json, sys, mlx_whisper

wav, out, video_end = sys.argv[1], sys.argv[2], float(sys.argv[3])
prompt = sys.argv[4] if len(sys.argv) > 4 else None
r = mlx_whisper.transcribe(wav, path_or_hf_repo="mlx-community/whisper-large-v3-turbo", language="ar",
                           word_timestamps=True, initial_prompt=prompt, condition_on_previous_text=False)
json.dump(r, open(out.replace(".ts", ".whisper.json"), "w"), ensure_ascii=False, indent=1)

lines, end = [], 0.0
for seg in r["segments"]:
    words = [(w["word"].strip(), round(w["start"], 2)) for w in seg.get("words", []) if w["word"].strip()]
    if words:
        lines.append(words)
        end = max(end, seg["end"])
        print(f'{words[0][1]:6.2f}  {" ".join(w for w, _ in words)}')

with open(out, "w") as f:
    f.write("// Draft from Whisper: proofread every word against the recording, keep the timings.\n")
    f.write("// One inner array per spoken line: [word, start second]. Numbers as digits, English in Latin, multi-word names joined with \\u00A0.\n")
    f.write("export const WORDS: [string, number][][] = [\n")
    for words in lines:
        f.write("  [" + ", ".join(f"[{json.dumps(w, ensure_ascii=False)}, {t}]" for w, t in words) + "],\n")
    f.write("];\n")
    f.write(f"export const SPEECH_END = {round(end, 2)};\n")
    f.write(f"export const VIDEO_END = {round(min(video_end, end + 2), 2)};\n")
print(f"{len(lines)} lines, speech ends {end:.2f}s -> {out}", file=sys.stderr)
