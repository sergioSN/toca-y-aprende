"""Generate local Castilian Spanish prompts. espeakng-loader 0.2.4 + ffmpeg."""
import ctypes as C
from pathlib import Path
import subprocess
import sys
import tempfile
import wave
import espeakng_loader as loader

ROOT = Path(__file__).resolve().parents[1]
PHRASES = {
    "circle": "Toca el círculo.", "square": "Toca el cuadrado.",
    "triangle": "Toca el triángulo.", "vowel-A": "Toca la a. A de avión.",
    "vowel-E": "Toca la e. E de elefante.", "vowel-I": "Toca la i. I de isla.",
    "vowel-O": "Toca la o. O de oso.", "vowel-U": "Toca la u. U de uvas.",
    "trace-guide": "Repasa con el dedo. Pulsa el ojo para ver cómo se hace.",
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

lib = C.CDLL(loader.get_library_path())
rate = lib.espeak_Initialize(2, 0, str(Path(loader.get_data_path()).parent).encode(), 0)
assert rate > 0
assert lib.espeak_SetVoiceByName(b"es+f3") == 0
assert lib.espeak_SetParameter(1, 142, 0) == 0  # words per minute
callback_type = C.CFUNCTYPE(C.c_int, C.POINTER(C.c_short), C.c_int, C.c_void_p)
data = bytearray()

@callback_type
def receive(source, size, _events):
    if source and size:
        data.extend(C.string_at(source, size * 2))
    return 0

lib.espeak_SetSynthCallback.argtypes = [callback_type]
lib.espeak_SetSynthCallback(receive)
lib.espeak_Synth.argtypes = [C.c_void_p, C.c_size_t, C.c_uint, C.c_int,
                            C.c_uint, C.c_uint, C.c_void_p, C.c_void_p]
for name, text in PHRASES.items():
    if len(sys.argv)>1 and name not in sys.argv[1:]:
        continue
    data.clear()
    text = text.encode("utf-8")
    assert lib.espeak_Synth(C.c_char_p(text), len(text) + 1, 0, 1, 0, 1, None, None) == 0
    assert len(data) > rate
    with tempfile.TemporaryDirectory() as d:
        path = str(Path(d) / "clip.wav")
        with wave.open(path, "wb") as stream:
            stream.setparams((1, 2, rate, 0, "NONE", "not compressed"))
            stream.writeframes(data)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", path, "-b:a", "32k",
                        "-map_metadata", "-1", str(ROOT / "audio" / (name + ".mp3"))],
                       check=True)
lib.espeak_Terminate()
