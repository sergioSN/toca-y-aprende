"""Render Spanish prompts locally with Piper 1.3.0 and FFmpeg.
Usage: python scripts/voice.py /path/to/es_ES-davefx-medium.onnx [cue ...]
"""
import argparse
import hashlib
from pathlib import Path
import subprocess
import tempfile
import wave
import onnxruntime
from piper import PiperVoice, SynthesisConfig

ROOT = Path(__file__).resolve().parents[1]
PHRASES = {
    "circle": "Toca el círculo.", "square": "Toca el cuadrado.",
    "triangle": "Toca el triángulo.", "vowel-A": "Toca la a. A de avión.",
    "vowel-E": "Toca la e. E de elefante.", "vowel-I": "Toca la i. I de isla.",
    "vowel-O": "Toca la o. O de oso.", "vowel-U": "Toca la u. U de uvas.",
    "finish-track": "¡Has terminado este juego! Puedes volver a inicio.",
    "greet": "¡Hola! Soy Tito. Elige una puerta y aprendemos juntos.",
    "trace-guide": "Tu turno. Dibuja con el dedo.",
    "retry": "Prueba otra vez.", "good": "¡Muy bien!", "done": "¡Lo hiciste!",
}
for i, word in enumerate(
    ("una", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"), 1
):
    PHRASES[f"number-{i}"] = f"Busca {word} {'manzana' if i == 1 else 'manzanas'}."

for i, word in enumerate(("uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve"),1):
    PHRASES[f"intro-{i}"] = f"Este es el {word}."
    PHRASES[f"find-{i}"] = f"Toca el {word}."
for key, word in (("circle","círculo"),("square","cuadrado"),("triangle","triángulo")):
    PHRASES[f"intro-{key}"] = f"Este es el {word}."
for letter in "AEIOU":
    PHRASES[f"intro-{letter}"] = f"Esta es la {letter.lower()}."

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("model", type=Path)
    parser.add_argument("cues", nargs="*")
    args = parser.parse_args()
    checks = (
        (args.model, "6658b03b1a6c316ee4c265a9896abc1393353c2d9e1bca7d66c2c442e222a917"),
        (Path(str(args.model) + ".json"),
         "0e0dda87c732f6f38771ff274a6380d9252f327dca77aa2963d5fbdf9ec54842"),
    )
    for path, digest in checks:
        with path.open("rb") as stream:
            if hashlib.file_digest(stream, "sha256").hexdigest() != digest:
                parser.error(f"No coincide con la versión fijada del modelo: {path}")
    if any(key not in PHRASES for key in args.cues):
        parser.error("Hay nombres de consignas no reconocidos.")
    onnxruntime.disable_telemetry_events()
    voice = PiperVoice.load(args.model)
    config = SynthesisConfig(length_scale=1.09, noise_scale=0.5,
                             noise_w_scale=0.65, volume=0.89)
    with tempfile.TemporaryDirectory() as work:
        clip = Path(work) / "clip.wav"
        for key in args.cues or PHRASES:
            with wave.open(str(clip), "wb") as stream:
                voice.synthesize_wav(PHRASES[key], stream, syn_config=config)
            subprocess.run(
                ["ffmpeg", "-v", "error", "-y", "-i", str(clip),
                 "-af", "adelay=65:all=1,apad=pad_dur=0.15",
                 "-ac", "1", "-ar", "24000", "-b:a", "48k", "-map_metadata", "-1",
                 str(ROOT / "audio" / (key + ".mp3"))],
                check=True,
            )

if __name__ == "__main__":
    main()
