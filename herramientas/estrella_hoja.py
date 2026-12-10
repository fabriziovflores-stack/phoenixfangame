"""Junta los cuadros sueltos de Estrella (arte-original/caso3/estrella/*.png, 512×512 con fondo transparente)
en una hoja de 8×4 celdas para hoja.py (con ALFA=1). Orden: 8 caras en pares (cerrada, abierta) y luego
abanico 1–4 y beso 1–6."""
from PIL import Image
D = "arte-original/caso3/estrella/estrella_"
caras = ["diva", "guino", "llanto", "miedo", "sorpresa", "ofendido", "pensativo", "quebrado"]
orden = [f"{c}_{m}" for c in caras for m in ("cerrada", "abierta")] + [f"abanico_{i}" for i in range(1, 5)] + [f"beso_{i}" for i in range(1, 7)]
H = Image.new("RGBA", (8 * 512, 4 * 512))
for k, n in enumerate(orden):
    H.paste(Image.open(D + n + ".png").convert("RGBA"), (k % 8 * 512, k // 8 * 512))
H.save("arte-original/caso3/estrella-hoja.png")
print(len(orden), "cuadros")
