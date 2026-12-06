"""Generate offline English and Valencian prompts; see docs/specs/2026-12-06-toca-languages-design.md."""
import argparse
import hashlib
import json
from pathlib import Path
import runpy
import subprocess
import tempfile
import wave
import numpy as np
import onnxruntime as rt
from piper import PiperVoice, SynthesisConfig

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("models", type=Path)
parser.add_argument("symbols", type=Path, help="Matcha-TTS v2-graphemes matcha/text/symbols.py")
parser.add_argument("--cue", action="append")
args = parser.parse_args()
digests = {
    "matxa.onnx": "4c19bfd51665e39f75d6fe69c61127bf06cfb53a501f14ccd348084d0dfa46ae",
    "en_GB-alba-medium.onnx": "401369c4a81d09fdd86c32c5c864440811dbdcc66466cde2d64f7133a66ad03b",
    "en_GB-alba-medium.onnx.json": "aa965a2f02ecced632c2694e1fc72bbff6d65f265fab567ca945918c73dd89f4",
}
for file, exp in digests.items():
    with (args.models / file).open("rb") as stream:
        if hashlib.file_digest(stream, "sha256").hexdigest() != exp:
            parser.error(f"Digest mismatch: {file}")
rt.disable_telemetry_events()
opts = rt.SessionOptions()
opts.intra_op_num_threads = 2
matxa = rt.InferenceSession(args.models / "matxa.onnx", sess_options=opts, providers=["CPUExecutionProvider"])
vocab = {c: i for i,c in enumerate(runpy.run_path(str(args.symbols))["symbols_graphemes"])}
piper = PiperVoice.load(args.models / "en_GB-alba-medium.onnx")
data = json.loads((root / "scripts/locale-prompts.json").read_text())
for lang, source in data.items():
    prompts = dict(source["other"])
    for key, name in zip(("circle", "square", "triangle"), source["shapes"]):
        prompts["intro-" + key] = source["show"].format(name=name)
        prompts[key] = source["pick"].format(name=name)
    for i, name in enumerate(source["numbers"], 1):
        if i < 10:
            prompts[f"intro-{i}"] = source["show"].format(name=name)
            prompts[f"find-{i}"] = source["pick"].format(name=name)
        prompts[f"number-{i}"] = source["count"].format(name=source["apple"][i-1])
    for key, name in zip("AEIOU", source["vowels"]):
        prompts["intro-" + key] = source["showLetter"].format(name=name)
        prompts["vowel-" + key] = source["pickLetter"].format(name=name)
    folder = root / "audio" / lang
    folder.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as work:
        wav = Path(work) / "clip.wav"
        for key,text in prompts.items():
            if args.cue and key not in args.cue:
                continue
            with wave.open(str(wav), "wb") as stream:
                if lang == "en":
                    piper.synthesize_wav(text, stream, syn_config=SynthesisConfig(length_scale=1.09, noise_scale=.5, noise_w_scale=.65))
                else:
                    # Same token ordering/interspersed blank as upstream grapheme tokenizer.
                    seq = [0]
                    for char in text.lower():
                        seq.extend((vocab[char], 0))
                    _, signal = matxa.run(None, {"x":np.array([seq],np.int64), "x_lengths":np.array([len(seq)],np.int64),
                        "scales":np.array([.65,1.05],np.float32), "spks":np.array([6],np.int64)})
                    pcm = signal.flatten()
                    if not np.isfinite(pcm).all() or max(abs(pcm)) < .02:
                        raise ValueError(f"Bad waveform: {key}")
                    stream.setnchannels(1)
                    stream.setsampwidth(2)
                    stream.setframerate(22050)
                    stream.writeframes((np.clip(pcm,-.97,.97)*32767).astype("<i2").tobytes())
            subprocess.run(["ffmpeg","-v","error","-y","-i",str(wav),"-af","adelay=65:all=1,apad=pad_dur=0.15",
                "-ar","24000","-ac","1","-b:a","48k","-map_metadata","-1",str(folder / (key+".mp3"))],check=True)
            print(lang,key,flush=True)
